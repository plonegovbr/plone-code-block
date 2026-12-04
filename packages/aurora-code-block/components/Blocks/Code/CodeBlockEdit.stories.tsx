import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';
import type { CodeBlockFields } from '@plonegovbr/code-block-core';
import { CODE_PYTHON, withBlock } from '../../../.storybook/fixtures';
import { expect, fn } from '../../../.storybook/test';
import CodeBlockEdit from './CodeBlockEdit';

type Data = CodeBlockFields & { '@type'?: string };
type Props = {
  block: string;
  data: Data;
  onChangeBlock: (block: string, data: Data) => void;
};

// Aurora passes more props, which the editor doesn't read.
const Edit = CodeBlockEdit as unknown as (props: Props) => JSX.Element;

/**
 * The Code Snippet in the page editor: the code is typed in the block, and
 * highlighted as it is typed. The language, style and line numbers are in
 * the block's settings.
 */
const meta = {
  title: 'Edit/Blocks/CodeBlock',
  component: Edit,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    block: 'code',
    data: { '@type': 'codeBlock', language: 'python', style: 'dark' },
    onChangeBlock: fn(),
  },
} satisfies Meta<typeof Edit>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A new block, before anything is typed. */
export const Empty: Story = {
  args: { data: { '@type': 'codeBlock' } },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByPlaceholderText('Type or paste the code'),
    ).toBeVisible();
  },
};

export const Typing: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const code = canvas.getByRole('textbox', { name: 'Code' });
    await userEvent.type(code, 'def answer():{Enter}return 42');
    await expect(code).toHaveValue('def answer():\nreturn 42');
    await expect(args.onChangeBlock).toHaveBeenLastCalledWith(
      'code',
      expect.objectContaining({ code: 'def answer():\nreturn 42' }),
    );
  },
};

export const Dark: Story = {
  args: { data: { ...meta.args.data, code: CODE_PYTHON } },
};

export const Light: Story = {
  args: { data: { ...meta.args.data, code: CODE_PYTHON, style: 'light' } },
};

export const WithoutLineNumbers: Story = {
  args: {
    data: { ...meta.args.data, code: CODE_PYTHON, showLineNumbers: false },
  },
};
