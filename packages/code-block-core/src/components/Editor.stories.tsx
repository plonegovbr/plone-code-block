import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect } from '../../.storybook/test';
import { highlight, languages } from '../prism/languages';
import Editor from './Editor';
import '../styles.css';

interface EditorStoryProps {
  value: string;
  codeStyle: string;
  tabSize: number;
  insertSpaces: boolean;
  ignoreTabKey: boolean;
  padding: number;
  readOnly: boolean;
  placeholder: string;
  textareaAriaLabel: string;
}

/** Keeps the value in state, so the story can be typed in. */
const EditorStory: React.FC<EditorStoryProps> = ({
  value,
  codeStyle,
  ...props
}) => {
  const [code, setCode] = React.useState(value);
  return (
    <div className={`code-block-wrapper edit ${codeStyle}`}>
      <Editor
        {...props}
        value={code}
        onValueChange={setCode}
        highlight={(text) => highlight(text, languages.python)}
        preClassName={`code-block-wrapper ${codeStyle} language-python`}
      />
    </div>
  );
};

const CODE = `from plone import api


def get_user(username):
    return api.user.get(username=username)
`;

const meta = {
  title: 'Components/Editor',
  component: EditorStory,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component: `
Text area that keeps highlighted code behind what is typed, used by the Code and Mermaid blocks.

- **Tab** and **Shift+Tab** indent and unindent the selected lines
- **Enter** keeps the indentation of the line
- **Backspace** removes a whole indent
- Typing a bracket or a quote wraps the selection
- **Ctrl+Z** undoes and **Ctrl+Shift+Z** redoes (**⌘** on a Mac)
- **Ctrl+M** stops capturing Tab, so the keyboard can leave the editor
- **Escape** leaves the editor
        `,
      },
    },
  },
  argTypes: {
    codeStyle: {
      name: 'Style',
      control: 'select',
      options: ['dark', 'light'],
    },
    tabSize: { name: 'Tab size', control: 'number' },
    insertSpaces: { name: 'Insert spaces', control: 'boolean' },
    ignoreTabKey: { name: 'Ignore Tab key', control: 'boolean' },
    padding: { name: 'Padding', control: 'number' },
    readOnly: { name: 'Read only', control: 'boolean' },
    placeholder: { name: 'Placeholder', control: 'text' },
  },
  args: {
    value: CODE,
    codeStyle: 'dark',
    tabSize: 2,
    insertSpaces: true,
    ignoreTabKey: false,
    padding: 10,
    readOnly: false,
    placeholder: '',
    textareaAriaLabel: 'Code',
  },
} satisfies Meta<typeof EditorStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Dark',
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Code' });
    await userEvent.type(textarea, '    x = 1{Enter}y');
    // Enter keeps the indentation of the line.
    await expect(textarea).toHaveValue(`${CODE}    x = 1\n    y`);
  },
};

export const Light: Story = {
  name: 'Light',
  args: { codeStyle: 'light' },
};

export const WideTabs: Story = {
  name: 'Four spaces on Tab',
  args: { tabSize: 4 },
};

export const IgnoreTab: Story = {
  name: 'Tab moves the focus',
  args: { ignoreTabKey: true },
};

export const ReadOnly: Story = {
  name: 'Read only',
  args: { readOnly: true },
};

export const Empty: Story = {
  name: 'Empty, with a placeholder',
  args: { value: '', placeholder: 'Type your code here' },
};
