import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { languages } from '../prism/languages';
import CodeEditor from './CodeEditor';
import type { CodeEditorProps } from './CodeEditor';

const Controlled = (props: Partial<CodeEditorProps> & { initial: string }) => {
  const { initial, onValueChange, ...rest } = props;
  const [value, setValue] = useState(initial);
  return (
    <CodeEditor
      language="python"
      grammar={languages.python}
      {...rest}
      value={value}
      onValueChange={(code) => {
        setValue(code);
        onValueChange?.(code);
      }}
    />
  );
};

describe('CodeEditor', () => {
  it('highlights the code', () => {
    const { container } = render(<Controlled initial="x = 1" />);
    expect(container.querySelector('pre .token.number')?.textContent).toBe('1');
  });

  it('is in the color style of the block', () => {
    const { container } = render(<Controlled initial="x" codeStyle="light" />);
    expect(container.firstElementChild?.className).toBe(
      'code-block-wrapper edit light',
    );
    expect(container.querySelector('pre')?.className).toBe(
      'code-block-wrapper light language-python',
    );
  });

  it('marks each line when the lines are numbered', () => {
    const { container } = render(
      <Controlled initial={'a\nb\nc'} showLineNumbers lineNbr={10} />,
    );
    expect(container.querySelectorAll('.line-number')).toHaveLength(3);
    const editor = container.querySelector<HTMLElement>(
      '.code-block-wrapper.edit > div',
    );
    expect(editor?.style.counterReset).toBe('linenumber 9');
  });

  it('marks no lines unless they are numbered', () => {
    const { container } = render(<Controlled initial={'a\nb'} />);
    expect(container.querySelector('.line-number')).toBeNull();
  });

  it('reports the code as it is typed', () => {
    const onValueChange = vi.fn();
    const { getByRole } = render(
      <Controlled initial="" onValueChange={onValueChange} aria-label="Code" />,
    );
    fireEvent.change(getByRole('textbox', { name: 'Code' }), {
      target: { value: 'print(1)' },
    });
    expect(onValueChange).toHaveBeenCalledWith('print(1)');
  });

  it('highlights code without a grammar as plain text', () => {
    const { container } = render(
      <CodeEditor value="<b>" onValueChange={() => {}} language="cobol" />,
    );
    expect(container.querySelector('pre')?.innerHTML).toBe('&lt;b&gt;<br>');
  });
});
