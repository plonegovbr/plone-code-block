import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export interface CopyCodeButtonProps {
  /** Returns the code to copy (evaluated lazily on click). */
  getCode: () => string;
  /** Optional extra class name. */
  className?: string;
}

const copyToClipboard = async (text: string): Promise<boolean> => {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea fallback.
    }
  }
  if (typeof document === 'undefined') return false;
  const area = document.createElement('textarea');
  area.value = text;
  area.style.position = 'fixed';
  area.style.top = '0';
  area.style.left = '0';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.focus();
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
};

/**
 * Styled, accessible copy-code button used in both the editor toolbar and the
 * published code block view.
 */
const CopyCodeButton = ({ getCode, className }: CopyCodeButtonProps) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyLabel = t('codeBlock.copy', { defaultValue: 'Copy' });
  const copiedLabel = t('codeBlock.copied', { defaultValue: 'Copied' });

  const handleClick = async () => {
    const ok = await copyToClipboard(getCode());
    if (ok) {
      setCopied(true);
    }
  };

  return (
    <button
      type="button"
      className={[
        'block-codeBlock__copy-btn',
        copied && 'block-codeBlock__copy-btn--copied',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => void handleClick()}
      aria-label={copied ? copiedLabel : copyLabel}
      data-copy-state={copied ? 'copied' : 'copy'}
    >
      {copied ? (
        <svg
          className="block-codeBlock__btn-icon"
          viewBox="0 0 16 16"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 8.5 6.5 12 13 4.5" />
        </svg>
      ) : (
        <svg
          className="block-codeBlock__btn-icon"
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
          <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
          <path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5" />
        </svg>
      )}
      <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
};

export default CopyCodeButton;
