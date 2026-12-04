import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';
import type { CodeBlockFields } from '@plonegovbr/code-block-core';
import {
  CODE_JAVASCRIPT,
  CODE_LONG_LINES,
  CODE_PYTHON,
  PUBLISHED_CODE_PARAMETERS,
  withBlock,
} from '../../../.storybook/fixtures';
import { expect } from '../../../.storybook/test';
import CodeBlockView from './CodeBlockView';

type Data = CodeBlockFields & {
  '@type'?: string;
  styles?: { align?: string; size?: string };
};

// Aurora passes more props, which the view doesn't read.
const View = CodeBlockView as unknown as (props: { data: Data }) => JSX.Element;

/**
 * The Code Snippet on a page: the code, highlighted, with a copy button, the
 * line numbers and the caption. The stories have the names and the data of
 * the Volto add-on's, which show the same block in Volto.
 */
const meta = {
  title: 'Public/Blocks/CodeBlock',
  component: View,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen', ...PUBLISHED_CODE_PARAMETERS },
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
} satisfies Meta<typeof View>;

export default meta;
type Story = StoryObj<typeof meta>;

const withData = (data: Data) => ({ data: { ...meta.args.data, ...data } });

export const Default: Story = {
  play: async ({ canvas }) => {
    // The code shows as text, then Prism highlights it.
    const [keyword] = await canvas.findAllByText('from');
    await expect(keyword).toHaveClass('token');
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
