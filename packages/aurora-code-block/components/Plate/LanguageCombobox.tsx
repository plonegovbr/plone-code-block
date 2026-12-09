import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { getLanguages } from '../../helpers/languages';

export interface LanguageComboboxProps {
  value: string;
  onChange: (language: string) => void;
}

const POPOVER_WIDTH = 220;
const POPOVER_MAX_HEIGHT = 310;
const VIEWPORT_MARGIN = 8;

/**
 * Searchable language selector rendered directly in the code block's editor
 * toolbar, backed by `config.settings.codeBlock.languages`. Portals its
 * popover to `document.body` so Plate's `overflow-hidden` container never
 * clips the list on short code blocks.
 */
const LanguageCombobox = ({ value, onChange }: LanguageComboboxProps) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null,
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const languages = useMemo(
    () =>
      Object.entries(getLanguages()).map(([id, { label }]) => ({
        value: id,
        label,
      })),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return languages;
    return languages.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q),
    );
  }, [languages, query]);

  const currentLabel =
    languages.find((item) => item.value === value)?.label ?? value;

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const top =
      spaceBelow < POPOVER_MAX_HEIGHT && rect.top > POPOVER_MAX_HEIGHT
        ? Math.max(VIEWPORT_MARGIN, rect.top - POPOVER_MAX_HEIGHT - 6)
        : rect.bottom + 6;
    const left = Math.min(
      Math.max(VIEWPORT_MARGIN, rect.left),
      Math.max(
        VIEWPORT_MARGIN,
        window.innerWidth - POPOVER_WIDTH - VIEWPORT_MARGIN,
      ),
    );
    setCoords({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (!open) return undefined;
    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !popoverRef.current?.contains(target)
      ) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  const selectLanguage = (next: string) => {
    onChange(next);
    setOpen(false);
    setQuery('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      setQuery('');
      triggerRef.current?.focus();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0,
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      selectLanguage(filtered[activeIndex].value);
    }
  };

  const activeOptionId = filtered[activeIndex]
    ? `${listboxId}-opt-${activeIndex}`
    : undefined;

  const popover =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={popoverRef}
            role="presentation"
            className="block-codeBlock__lang-popover"
            style={
              coords
                ? { top: `${coords.top}px`, left: `${coords.left}px` }
                : undefined
            }
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="block-codeBlock__lang-search-wrap">
              <svg
                className="block-codeBlock__lang-search-icon"
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="7" cy="7" r="4.5" />
                <path d="m10.5 10.5 3.5 3.5" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={activeOptionId}
                className="block-codeBlock__lang-search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t('codeBlock.searchLanguage', {
                  defaultValue: 'Search language...',
                })}
                aria-label={t('codeBlock.searchLanguage', {
                  defaultValue: 'Search language...',
                })}
              />
            </div>
            <ul
              id={listboxId}
              role="listbox"
              className="block-codeBlock__lang-list"
              aria-label={t('codeBlock.selectLanguage', {
                defaultValue: 'Code block language',
              })}
            >
              {filtered.length === 0 ? (
                <li className="block-codeBlock__lang-empty">
                  {t('codeBlock.noLanguageFound', {
                    defaultValue: 'No language found.',
                  })}
                </li>
              ) : (
                filtered.map((item, index) => {
                  const selected = item.value === value;
                  const active = index === activeIndex;
                  return (
                    <li
                      key={item.value}
                      id={`${listboxId}-opt-${index}`}
                      role="option"
                      aria-selected={selected}
                      className={[
                        'block-codeBlock__lang-option',
                        selected && 'block-codeBlock__lang-option--selected',
                        active && 'block-codeBlock__lang-option--active',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseDown={(event) => {
                        event.preventDefault();
                        selectLanguage(item.value);
                      }}
                    >
                      <span
                        className="block-codeBlock__lang-check"
                        aria-hidden="true"
                      >
                        {selected ? '✓' : ''}
                      </span>
                      <span>{item.label}</span>
                    </li>
                  );
                })
              )}
            </ul>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className="block-codeBlock__lang-picker">
      <button
        ref={triggerRef}
        type="button"
        className="block-codeBlock__toolbar-btn block-codeBlock__lang-trigger"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-haspopup="listbox"
        // The name includes the visible language, as WCAG 2.5.3 asks.
        aria-label={t('codeBlock.languageButton', {
          defaultValue: 'Code block language: {{language}}',
          language: currentLabel,
        })}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => {
          setOpen((prev) => !prev);
          setActiveIndex(0);
        }}
      >
        <span>{currentLabel}</span>
        <svg
          className="block-codeBlock__btn-icon"
          viewBox="0 0 16 16"
          width="12"
          height="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
      {popover}
    </div>
  );
};

export default LanguageCombobox;
