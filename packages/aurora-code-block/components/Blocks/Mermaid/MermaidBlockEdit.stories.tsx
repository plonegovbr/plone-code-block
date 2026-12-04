import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';
import type { MermaidBlockFields } from '@plonegovbr/code-block-core';
import { MERMAID_FLOWCHART, withBlock } from '../../../.storybook/fixtures';
import { expect, fn } from '../../../.storybook/test';
import MermaidBlockEdit from './MermaidBlockEdit';

type Data = MermaidBlockFields & { '@type'?: string };
type Props = {
  block: string;
  data: Data;
  onChangeBlock: (block: string, data: Data) => void;
};

// Aurora passes more props, which the editor doesn't read.
const Edit = MermaidBlockEdit as unknown as (props: Props) => JSX.Element;

/**
 * The Mermaid Diagram in the page editor: the definition is typed in the
 * block, and the diagram is drawn below it.
 */
const meta = {
  title: 'Edit/Blocks/MermaidBlock',
  component: Edit,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    block: 'mermaid',
    data: { '@type': 'mermaidBlock' },
    onChangeBlock: fn(),
  },
} satisfies Meta<typeof Edit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Mermaid definition' }),
    ).toBeVisible();
  },
};

export const Typing: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const definition = canvas.getByRole('textbox', {
      name: 'Mermaid definition',
    });
    await userEvent.type(definition, 'graph TD{Enter}A --> B');
    await expect(args.onChangeBlock).toHaveBeenLastCalledWith(
      'mermaid',
      expect.objectContaining({ code: 'graph TD\nA --> B' }),
    );
  },
};

export const WithDiagram: Story = {
  args: { data: { '@type': 'mermaidBlock', code: MERMAID_FLOWCHART } },
};
