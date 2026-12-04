import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  CODE_JAVASCRIPT,
  CODE_LONG_LINES,
  CODE_PYTHON,
  PUBLISHED_CODE_PARAMETERS,
} from '../../.storybook/fixtures';
import { expect } from '../../.storybook/test';
import CodeBlockContent from './CodeBlockContent';
import '../styles.css';

/**
 * The published code of the Code block, in both add-ons: highlighted, with
 * the copy button, the line numbers and the caption. Each add-on puts it in
 * its block, which sets the width and alignment.
 */
const meta = {
  title: 'Components/CodeBlockContent',
  component: CodeBlockContent,
  decorators: [
    (Story) => (
      <div style={{ width: 720, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  parameters: { ...PUBLISHED_CODE_PARAMETERS },
  tags: ['autodocs'],
  args: {
    code: CODE_PYTHON,
    language: 'python',
    style: 'dark',
    showLineNumbers: true,
    wrapLongLines: true,
  },
  argTypes: {
    style: { control: 'select', options: ['dark', 'light'] },
  },
} satisfies Meta<typeof CodeBlockContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: Story = {
  play: async ({ canvas }) => {
    // The code shows as text, then Prism highlights it.
    const [keyword] = await canvas.findAllByText('import');
    await expect(keyword).toHaveClass('token');
    await expect(
      await canvas.findByRole('button', { name: 'Copy' }),
    ).toBeVisible();
  },
};

export const Light: Story = { args: { style: 'light' } };

export const JavaScript: Story = {
  args: { language: 'javascript', code: CODE_JAVASCRIPT },
};

/** A language with no grammar shows as plain text. */
export const PlainText: Story = { args: { language: 'plain' } };

export const LongLinesWrapped: Story = { args: { code: CODE_LONG_LINES } };

export const LongLinesNotWrapped: Story = {
  args: { code: CODE_LONG_LINES, wrapLongLines: false },
};

export const WithCaption: Story = {
  args: {
    caption_title: 'Plone Admin Password Update',
    caption_description:
      'Updates the admin password in a Plone instance with makerequest.',
  },
};
