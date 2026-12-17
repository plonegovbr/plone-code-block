import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CodeBlockFields } from '@plonegovbr/code-block-core';
import { Plate, PlateContent, usePlateEditor } from 'platejs/react';
import { CODE_PYTHON, withBlock } from '../../../.storybook/fixtures';
import { expect, fn } from '../../../.storybook/test';
import {
  PrismCodeBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
} from '../../Plate/codeBlockKit';
import {
  createCodeBlockElement,
  getBlockCode,
} from '../../Plate/codeBlockTransforms';
import type { TCodeBlockElement } from '../../Plate/types';

type Data = CodeBlockFields & { '@type'?: string };
type Props = {
  data: Data;
  onChangeCode?: (code: string) => void;
};

const EDITOR_PLUGINS = [
  PrismCodeBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
];

function PlateCodeBlockEditStory({ data, onChangeCode }: Props) {
  const initial = createCodeBlockElement({
    code: data.code ?? '',
    language: data.language,
    style: data.style,
    showLineNumbers: data.showLineNumbers,
    wrapLongLines: data.wrapLongLines,
    lineNbr: data.lineNbr,
    highlightLines: data.highlightLines,
    caption_title: data.caption_title,
    caption_description: data.caption_description,
  });

  const editor = usePlateEditor(
    {
      plugins: EDITOR_PLUGINS,
      value: [initial],
    },
    [
      data.code,
      data.language,
      data.style,
      data.showLineNumbers,
      data.wrapLongLines,
      data.lineNbr,
      data.highlightLines,
    ],
  );

  return (
    <Plate
      editor={editor}
      onChange={({ value }) => {
        const node = value[0] as TCodeBlockElement | undefined;
        if (node) onChangeCode?.(getBlockCode(node));
      }}
    >
      <PlateContent aria-label="Code editor" />
    </Plate>
  );
}

/**
 * The native Plate Code Block in the page editor: live Prism syntax
 * highlighting on real Slate lines, inline searchable language combobox,
 * theme/line-numbers/wrap toggles, JSON formatter, and copy button.
 */
const meta = {
  title: 'Edit/Blocks/CodeBlock',
  component: PlateCodeBlockEditStory,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    data: { '@type': 'codeBlock', language: 'python', style: 'dark' },
    onChangeCode: fn(),
  },
} satisfies Meta<typeof PlateCodeBlockEditStory>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A new block, before anything is typed. */
export const Empty: Story = {
  args: { data: { '@type': 'codeBlock' } },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Code block language: Python' }),
    ).toBeVisible();
  },
};

export const Dark: Story = {
  args: { data: { ...meta.args.data, code: CODE_PYTHON } },
  play: async ({ canvas }) => {
    // Slate renders the text in its own span, inside the leaf that carries
    // Prism's classes.
    const [keyword] = await canvas.findAllByText('from');
    await expect(keyword.closest('.token')).toHaveClass('keyword');
    await expect(canvas.getByRole('button', { name: 'Copy' })).toBeVisible();
  },
};

export const Light: Story = {
  args: { data: { ...meta.args.data, code: CODE_PYTHON, style: 'light' } },
};

export const WithoutLineNumbers: Story = {
  args: {
    data: { ...meta.args.data, code: CODE_PYTHON, showLineNumbers: false },
  },
};

/** The lines 2 and 5 to 7 are highlighted, in the editor too. */
export const HighlightedLines: Story = {
  args: {
    data: { ...meta.args.data, code: CODE_PYTHON, highlightLines: '2, 5-7' },
  },
};

export const HighlightedLinesLight: Story = {
  args: {
    data: {
      ...meta.args.data,
      code: CODE_PYTHON,
      style: 'light',
      highlightLines: '2, 5-7',
    },
  },
};
