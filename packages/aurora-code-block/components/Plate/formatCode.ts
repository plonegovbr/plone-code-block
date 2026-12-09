const FORMATTABLE_LANGUAGES = new Set(['json']);

/** Whether the code block toolbar offers an auto-format action for this language. */
export const canFormatLanguage = (language?: string): boolean =>
  Boolean(language && FORMATTABLE_LANGUAGES.has(language.toLowerCase()));

/**
 * Formats source code for supported languages. Returns `null` if the language
 * is unsupported or the syntax is invalid so user code is never corrupted.
 */
export const formatCode = (code: string, language?: string): string | null => {
  if (!language) return null;
  if (language.toLowerCase() === 'json') {
    try {
      return JSON.stringify(JSON.parse(code), null, 2);
    } catch {
      return null;
    }
  }
  return null;
};
