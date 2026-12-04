import { fireEvent, render, screen } from '@testing-library/react';
import type { BlockEditProps, BlockViewProps } from '@plone/types';
import { describe, expect, it, vi } from 'vitest';
import CodeBlockEdit from './CodeBlockEdit';
import CodeBlockView from './CodeBlockView';
import { CodeBlockSchema } from './schema';

const view = (data: Record<string, unknown>) =>
  render(
    <CodeBlockView
      {...({
        data: { '@type': 'codeBlock', ...data },
      } as unknown as BlockViewProps)}
    />,
  );

const edit = (data: Record<string, unknown>, onChangeBlock = vi.fn()) => {
  render(
    <CodeBlockEdit
      {...({
        block: 'a',
        data: { '@type': 'codeBlock', ...data },
        onChangeBlock,
      } as unknown as BlockEditProps)}
    />,
  );
  return onChangeBlock;
};

describe('CodeBlockView', () => {
  it('renders nothing without code', () => {
    const { container } = view({});
    expect(container.innerHTML).toBe('');
  });

  it('highlights the code with the defaults of the settings', () => {
    const { container } = view({ code: 'x = 1' });
    expect(container.querySelector('.block-codeBlock__frame')).not.toBeNull();
    expect(container.querySelector('.code-block-wrapper')).toHaveClass(
      'dark',
      'wrapLongLines',
    );
    expect(container.querySelector('pre')).toHaveClass(
      'language-python',
      'line-numbers',
    );
    expect(container.querySelector('.token.number')).toHaveTextContent('1');
  });

  it('shows content made in Volto as it is', () => {
    const { container } = view({
      code: 'echo 1',
      language: 'bash',
      style: 'light',
      showLineNumbers: false,
      caption_title: 'A title',
      styles: { align: 'left', size: 's' },
    });
    expect(container.querySelector('.code-block-wrapper')).toHaveClass('light');
    expect(container.querySelector('pre')).toHaveClass('language-bash');
    expect(container.querySelector('pre')).not.toHaveClass('line-numbers');
    expect(screen.getByText('A title')).toBeInTheDocument();
  });
});

describe('CodeBlockEdit', () => {
  it('sets the language and the style of a new block', () => {
    const onChangeBlock = edit({});
    expect(onChangeBlock).toHaveBeenCalledWith('a', {
      '@type': 'codeBlock',
      language: 'python',
      style: 'dark',
    });
  });

  it('keeps the style of a block without a language', () => {
    const onChangeBlock = edit({ style: 'light' });
    expect(onChangeBlock).toHaveBeenCalledWith(
      'a',
      expect.objectContaining({ language: 'python', style: 'light' }),
    );
    expect(document.querySelector('.code-block-wrapper.edit')).toHaveClass(
      'light',
    );
  });

  it('saves the code as it is typed', () => {
    const onChangeBlock = edit({ language: 'python', style: 'dark' });
    fireEvent.change(screen.getByRole('textbox', { name: 'Code' }), {
      target: { value: 'print(1)' },
    });
    expect(onChangeBlock).toHaveBeenLastCalledWith(
      'a',
      expect.objectContaining({ code: 'print(1)' }),
    );
  });

  it('numbers the lines from the first line number', () => {
    edit({ code: 'a\nb', language: 'python', style: 'dark', lineNbr: 5 });
    expect(document.querySelectorAll('.line-number')).toHaveLength(2);
  });

  it('shows the caption', () => {
    edit({ code: 'a', caption_title: 'A title', caption_description: 'More' });
    expect(screen.getByText('A title')).toBeInTheDocument();
    expect(screen.getByText('More')).toBeInTheDocument();
  });
});

describe('CodeBlockSchema', () => {
  it('lists the languages of the settings', () => {
    const { language } = CodeBlockSchema().properties as {
      language: { choices: [string, string][] };
    };
    expect(language.choices).toContainEqual(['python', 'Python']);
    expect(language.choices).toContainEqual(['bash', 'Bash']);
  });
});
