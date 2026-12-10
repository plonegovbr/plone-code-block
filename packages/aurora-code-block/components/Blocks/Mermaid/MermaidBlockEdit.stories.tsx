import type { Meta, StoryObj } from '@storybook/react-vite';
import type { MermaidBlockFields } from '@plonegovbr/code-block-core';
import { Plate, PlateContent, usePlateEditor } from 'platejs/react';
import { MERMAID_FLOWCHART, withBlock } from '../../../.storybook/fixtures';
import { expect, fn } from '../../../.storybook/test';
import {
  MermaidBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
} from '../../Plate/codeBlockKit';
import {
  createMermaidBlockElement,
  getBlockCode,
} from '../../Plate/codeBlockTransforms';
import type { TMermaidBlockElement } from '../../Plate/types';

type Data = MermaidBlockFields & { '@type'?: string };
type Props = {
  data: Data;
  onChangeCode?: (code: string) => void;
};

const EDITOR_PLUGINS = [
  MermaidBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
];

function PlateMermaidBlockEditStory({ data, onChangeCode }: Props) {
  const initial = createMermaidBlockElement({
    code: data.code ?? '',
    caption_title: data.caption_title,
    caption_description: data.caption_description,
  });

  const editor = usePlateEditor(
    {
      plugins: EDITOR_PLUGINS,
      value: [initial],
    },
    [data.code],
  );

  return (
    <Plate
      editor={editor}
      onChange={({ value }) => {
        const node = value[0] as TMermaidBlockElement | undefined;
        if (node) onChangeCode?.(getBlockCode(node));
      }}
    >
      <PlateContent aria-label="Mermaid editor" />
    </Plate>
  );
}

/**
 * The native Plate Mermaid Diagram in the page editor: Prism-highlighted
 * Mermaid source lines with live preview and inline view-mode switcher.
 */
const meta = {
  title: 'Edit/Blocks/MermaidBlock',
  component: PlateMermaidBlockEditStory,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    data: { '@type': 'mermaidBlock' },
    onChangeCode: fn(),
  },
} satisfies Meta<typeof PlateMermaidBlockEditStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Type the Mermaid definition of the diagram'),
    ).toBeVisible();
    await expect(
      canvas.getByRole('button', { name: 'Code & Preview' }),
    ).toBeVisible();
  },
};

export const WithDiagram: Story = {
  args: { data: { '@type': 'mermaidBlock', code: MERMAID_FLOWCHART } },
};
