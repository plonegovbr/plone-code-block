import { describe, expect, it } from 'vitest';
import Prism from './prism';
import {
  DEFAULT_LANGUAGES,
  getGrammar,
  highlight,
  languages,
} from './languages';

describe('Prism', () => {
  it('does not highlight the page on its own', () => {
    expect(Prism.manual).toBe(true);
  });

  it('is the global instance', () => {
    expect((window as unknown as { Prism: unknown }).Prism).toBe(Prism);
  });
});

describe('DEFAULT_LANGUAGES', () => {
  it('has the grammars of the Prism instance', () => {
    expect(DEFAULT_LANGUAGES.python.language).toBe(languages.python);
    expect(DEFAULT_LANGUAGES.tsx.language).toBe(languages.tsx);
  });

  it.each(
    Object.entries(DEFAULT_LANGUAGES).filter(([id]) => id !== 'markdown'),
  )('has a grammar for %s', (_id, language) => {
    expect(language.language).toBeDefined();
  });
});

describe('getGrammar', () => {
  const python = { comment: /#.*/ };
  const available = {
    python: { label: 'Python', language: python },
    markdown: { label: 'Markdown', language: undefined },
  };

  it('returns the grammar of a language', () => {
    expect(getGrammar(available, 'python')).toBe(python);
  });

  it.each([[undefined], ['cobol'], ['markdown']])(
    'falls back to plain text for %s',
    (language) => {
      expect(getGrammar(available, language)).toEqual({});
    },
  );
});

describe('highlight', () => {
  it('highlights code as HTML', () => {
    expect(highlight('x = 1', languages.python)).toContain(
      '<span class="token number">1</span>',
    );
  });

  it('escapes plain text', () => {
    expect(highlight('<b>', {})).toBe('&lt;b>');
  });
});
