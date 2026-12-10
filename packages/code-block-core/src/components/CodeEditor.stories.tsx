import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CODE_PYTHON } from '../../.storybook/fixtures';
import { expect, fn } from '../../.storybook/test';
import { DEFAULT_LANGUAGES, getGrammar } from '../prism/languages';
import CodeEditor, { type CodeEditorProps } from './CodeEditor';
import '../styles.css';

/** Keeps the value in state, so the story can be typed in. */
const CodeEditorStory = ({
  value,
  onValueChange,
  ...props
}: CodeEditorProps) => {
  const [code, setCode] = useState(value);
  return (
    <CodeEditor
      {...props}
      value={code}
      onValueChange={(next) => {
        setCode(next);
        onValueChange(next);
      }}
    />
  );
};

/**
 * The editor of the Code and Mermaid blocks, in both add-ons: a text area
 * over the code, highlighted as it is typed, in the style of the published
 * block, with its line numbers.
 */
const meta = {
  title: 'Components/CodeEditor',
  component: CodeEditorStory,
  // The width of a block in the editor.
  decorators: [
    (Story) => (
      <div style={{ width: 720, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  args: {
    value: CODE_PYTHON,
    onValueChange: fn(),
    language: 'python',
    grammar: getGrammar(DEFAULT_LANGUAGES, 'python'),
    codeStyle: 'dark',
    showLineNumbers: true,
    lineNbr: 1,
    'aria-label': 'Code',
    placeholder: 'Type or paste the code',
  },
  argTypes: {
    codeStyle: { control: 'select', options: ['dark', 'light'] },
    grammar: { control: false },
  },
} satisfies Meta<typeof CodeEditorStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const code = canvas.getByRole('textbox', { name: 'Code' });
    await userEvent.type(code, '{Enter}print(site)');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      `${CODE_PYTHON}\nprint(site)`,
    );
    // One number per line of code.
    await expect(
      canvas.getAllByText((_, element) =>
        Boolean(element?.classList.contains('line-number')),
      ),
    ).toHaveLength(CODE_PYTHON.split('\n').length + 1);
  },
};

export const Light: Story = { args: { codeStyle: 'light' } };

export const WithoutLineNumbers: Story = { args: { showLineNumbers: false } };

/** The numbers start at the block's first line number. */
export const StartingAtLine10: Story = { args: { lineNbr: 10 } };

export const Empty: Story = { args: { value: '' } };

export const ReadOnly: Story = { args: { readOnly: true } };
