import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CodeBlockFields } from '@plonegovbr/code-block-core';
import { PlateRenderer } from '@plone/plate/components/editor';
import {
  CODE_JAVASCRIPT,
  CODE_LONG_LINES,
  CODE_PYTHON,
  withBlock,
} from '../../../.storybook/fixtures';
import { expect } from '../../../.storybook/test';
import { BaseCodeBlockKit } from '../../Plate/codeBlockBaseKit';
import { createCodeBlockElement } from '../../Plate/codeBlockTransforms';

type Data = CodeBlockFields & {
  '@type'?: string;
  styles?: { align?: string; size?: string };
};

function PlateCodeBlockViewStory({ data }: { data: Data }) {
  const node = createCodeBlockElement({
    code: data.code ?? '',
    language: data.language,
    style: data.style,
    showLineNumbers: data.showLineNumbers,
    wrapLongLines: data.wrapLongLines,
    lineNbr: data.lineNbr,
    highlightLines: data.highlightLines,
    caption_title: data.caption_title,
    caption_description: data.caption_description,
    align: data.styles?.align,
    size: data.styles?.size,
  });

  return (
    <PlateRenderer
      editorConfig={{ plugins: BaseCodeBlockKit }}
      value={[node]}
    />
  );
}

/**
 * The native Plate Code Block on a published page: Prism-highlighted code,
 * language badge, upgraded copy button, pure CSS line numbers and caption.
 */
const meta = {
  title: 'Public/Blocks/CodeBlock',
  component: PlateCodeBlockViewStory,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    data: {
      '@type': 'codeBlock',
      language: 'python',
      style: 'dark',
      code: CODE_PYTHON,
      showLineNumbers: true,
      wrapLongLines: true,
    },
  },
} satisfies Meta<typeof PlateCodeBlockViewStory>;

export default meta;
type Story = StoryObj<typeof meta>;

const withData = (data: Data) => ({ data: { ...meta.args.data, ...data } });

export const Default: Story = {
  play: async ({ canvas }) => {
    // Slate renders the text in its own span, inside the leaf that carries
    // Prism's classes.
    const [keyword] = await canvas.findAllByText('from');
    await expect(keyword.closest('.token')).toHaveClass('keyword');
    await expect(
      await canvas.findByRole('button', { name: 'Copy' }),
    ).toBeVisible();
  },
};

export const DarkStyle: Story = { args: withData({ style: 'dark' }) };

export const LightStyle: Story = { args: withData({ style: 'light' }) };

export const PythonCode: Story = {};

export const JavaScriptCode: Story = {
  args: withData({ language: 'javascript', code: CODE_JAVASCRIPT }),
};

export const WithLineNumbers: Story = {
  args: withData({ showLineNumbers: true }),
};

export const WithoutLineNumbers: Story = {
  args: withData({ showLineNumbers: false }),
};

export const HighlightedLines: Story = {
  args: withData({ highlightLines: '2, 5-7' }),
};

export const HighlightedLinesLight: Story = {
  args: withData({ style: 'light', highlightLines: '2, 5-7' }),
};

/** The code starts at line 41, so 42 is its second line. */
export const HighlightedLinesFromLine41: Story = {
  args: withData({
    code: CODE_JAVASCRIPT,
    language: 'javascript',
    lineNbr: 41,
    highlightLines: '42, 45-47',
  }),
};

export const LongLines: Story = {
  args: withData({ code: CODE_LONG_LINES, wrapLongLines: true }),
};

export const LongLinesNoWrap: Story = {
  args: withData({
    code: CODE_LONG_LINES,
    showLineNumbers: false,
    wrapLongLines: false,
  }),
};

export const WithCaption: Story = {
  args: withData({
    caption_title: 'Plone Admin Password Update',
    caption_description:
      'This script demonstrates how to update the admin password in a Plone instance using the makerequest utility.',
  }),
};

export const WithLongCaption: Story = {
  args: withData({
    language: 'javascript',
    code: CODE_JAVASCRIPT,
    caption_title: 'React Component with Redux',
    caption_description:
      'This React component demonstrates the use of Redux hooks.\nIt uses useSelector to access the user state from the Redux store.\nThe component is written using modern React functional components and JSX syntax.\nIdeal for modern React applications with state management.',
  }),
};

export const LightStyleWithCaption: Story = {
  args: withData({
    language: 'javascript',
    style: 'light',
    code: CODE_JAVASCRIPT,
    caption_title: 'React Functional Component',
    caption_description:
      'Example of a modern React component using hooks and Redux.',
  }),
};

export const MinimalNoLineNumbers: Story = {
  args: withData({
    showLineNumbers: false,
    caption_title: 'Quick Example',
    caption_description: 'Simple code snippet without line numbers.',
  }),
};

export const SizeSmall: Story = {
  args: withData({
    language: 'javascript',
    code: CODE_JAVASCRIPT,
    styles: { align: 'center', size: 's' },
    caption_title: 'Small Code Block',
    caption_description: 'Max width of 400px. Perfect for small snippets.',
  }),
};

export const SizeMedium: Story = {
  args: withData({
    styles: { align: 'center', size: 'm' },
    caption_title: 'Medium Code Block',
    caption_description: 'Max width of 600px. Good for most code examples.',
  }),
};

export const SizeLarge: Story = {
  args: withData({
    styles: { align: 'center', size: 'l' },
    caption_title: 'Large Code Block',
    caption_description: 'The whole width of the column.',
  }),
};

export const SizeLargeCentered: Story = {
  args: withData({
    code: CODE_LONG_LINES,
    wrapLongLines: false,
    styles: { align: 'center', size: 'l' },
    caption_title: 'Full Width Code Block',
    caption_description:
      'When large size is combined with center alignment, the block uses 100% width for maximum space.',
  }),
};

export const LeftAlignedSmall: Story = {
  args: withData({
    language: 'javascript',
    code: CODE_JAVASCRIPT,
    styles: { align: 'left', size: 's' },
    caption_title: 'Left-Aligned Small Block',
    caption_description:
      'Text flows around on the right. Great for inline examples.',
  }),
};

export const RightAlignedMedium: Story = {
  args: withData({
    style: 'light',
    styles: { align: 'right', size: 'm' },
    caption_title: 'Right-Aligned Medium Block',
    caption_description: 'Text flows around on the left.',
  }),
};

export const CenteredLarge: Story = {
  args: withData({
    styles: { align: 'center', size: 'l' },
    caption_title: 'Centered Large Block',
    caption_description:
      'Uses full width (100%) when centered with large size.',
  }),
};
