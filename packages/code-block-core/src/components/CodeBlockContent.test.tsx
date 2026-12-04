import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import CodeBlockContent from './CodeBlockContent';

describe('CodeBlockContent', () => {
  it('renders nothing without code', () => {
    const { container } = render(<CodeBlockContent />);
    expect(container.innerHTML).toBe('');
  });

  it('uses the defaults of the settings form', () => {
    const { container } = render(<CodeBlockContent code="print(1)" />);
    const wrapper = container.querySelector('.code-block-wrapper');
    const pre = container.querySelector('pre');
    expect(wrapper?.className).toBe('code-block-wrapper dark wrapLongLines');
    expect(pre?.classList.contains('language-python')).toBe(true);
    expect(pre?.classList.contains('line-numbers')).toBe(true);
    expect(pre?.getAttribute('data-start')).toBe('1');
    expect(container.querySelector('.token.number')?.textContent).toBe('1');
  });

  it('keeps explicit values, even when false', () => {
    const { container } = render(
      <CodeBlockContent
        code="a"
        language="bash"
        // The data field, not the `style` attribute.
        {...{ style: 'light' }}
        lineNbr={5}
        showLineNumbers={false}
        wrapLongLines={false}
      />,
    );
    const wrapper = container.querySelector('.code-block-wrapper');
    const pre = container.querySelector('pre');
    expect(wrapper?.className).toBe('code-block-wrapper light');
    expect(pre?.classList.contains('language-bash')).toBe(true);
    expect(pre?.classList.contains('line-numbers')).toBe(false);
    expect(pre?.getAttribute('data-start')).toBe('5');
  });

  it('highlights with the languages it is given', () => {
    const languages = {
      custom: { label: 'Custom', language: { keyword: /\bfoo\b/ } },
    };
    const { container } = render(
      <CodeBlockContent
        code="foo bar"
        language="custom"
        languages={languages}
      />,
    );
    expect(container.querySelector('.token.keyword')?.textContent).toBe('foo');
  });

  it.each(['cobol', 'markdown'])('does not break on %s', (language) => {
    const { container } = render(
      <CodeBlockContent code="a" language={language} />,
    );
    expect(container.querySelector('code')?.textContent).toContain('a');
  });

  it('shows the caption', () => {
    const { container } = render(
      <CodeBlockContent
        code="a"
        caption_title="A title"
        caption_description="A description"
      />,
    );
    expect(
      container.querySelector('.codeBlockCaption .title')?.textContent,
    ).toBe('A title');
  });
});
