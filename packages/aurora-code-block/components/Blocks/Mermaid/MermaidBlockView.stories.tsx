import type { Meta, StoryObj } from '@storybook/react-vite';
import type { MermaidBlockFields } from '@plonegovbr/code-block-core';
import { PlateRenderer } from '@plone/plate/components/editor';
import {
  MERMAID_CLASS_DIAGRAM,
  MERMAID_FLOWCHART,
  MERMAID_PIE_CHART,
  MERMAID_SEQUENCE,
  withBlock,
} from '../../../.storybook/fixtures';
import { expect } from '../../../.storybook/test';
import { BaseCodeBlockKit } from '../../Plate/codeBlockBaseKit';
import { createMermaidBlockElement } from '../../Plate/codeBlockTransforms';

type Data = MermaidBlockFields & {
  '@type'?: string;
  styles?: { align?: string };
};

function PlateMermaidBlockViewStory({ data }: { data: Data }) {
  const node = createMermaidBlockElement({
    code: data.code ?? '',
    caption_title: data.caption_title,
    caption_description: data.caption_description,
    align: data.styles?.align,
  });

  return (
    <PlateRenderer
      editorConfig={{ plugins: BaseCodeBlockKit }}
      value={[node]}
    />
  );
}

/**
 * The native Plate Mermaid Diagram on a published page, drawn from its source
 * lines.
 */
const meta = {
  title: 'Public/Blocks/MermaidBlock',
  component: PlateMermaidBlockViewStory,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    data: {
      '@type': 'mermaidBlock',
      code: MERMAID_SEQUENCE,
      styles: { align: 'center' },
    },
  },
} satisfies Meta<typeof PlateMermaidBlockViewStory>;

export default meta;
type Story = StoryObj<typeof meta>;

const withData = (data: Data) => ({ data: { ...meta.args.data, ...data } });

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(await waitForSvg(canvasElement)).toBeInstanceOf(SVGSVGElement);
  },
};

/** Mermaid draws the diagram once it loads, after the story renders. */
async function waitForSvg(element: HTMLElement) {
  for (let attempt = 0; attempt < 100; attempt++) {
    const svg = element.querySelector('.mermaidDiagram svg');
    if (svg) return svg;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return null;
}

export const SequenceDiagram: Story = {};

export const FlowChart: Story = { args: withData({ code: MERMAID_FLOWCHART }) };

export const ClassDiagram: Story = {
  args: withData({ code: MERMAID_CLASS_DIAGRAM }),
};

export const PieChart: Story = { args: withData({ code: MERMAID_PIE_CHART }) };

export const AlignLeft: Story = {
  args: withData({ styles: { align: 'left' } }),
};

export const AlignCenter: Story = {
  args: withData({ code: MERMAID_FLOWCHART, styles: { align: 'center' } }),
};

export const AlignRight: Story = {
  args: withData({ code: MERMAID_CLASS_DIAGRAM, styles: { align: 'right' } }),
};

export const WithCaption: Story = {
  args: withData({
    caption_title: 'Communication Flow',
    caption_description: 'A conversation between Alice and John.',
  }),
};

export const WithLongCaption: Story = {
  args: withData({
    code: MERMAID_FLOWCHART,
    caption_title: 'Nested Subgraphs Example',
    caption_description:
      'A flowchart with nested subgraphs.\nEach subgraph has its own direction.\nThe arrows connect the subgraphs and the nodes inside them.',
  }),
};

export const LeftAlignedWithCaption: Story = {
  args: withData({
    code: MERMAID_PIE_CHART,
    styles: { align: 'left' },
    caption_title: 'Pet Adoption Statistics',
    caption_description: 'The pets adopted by volunteers.',
  }),
};

export const RightAlignedWithCaption: Story = {
  args: withData({
    code: MERMAID_CLASS_DIAGRAM,
    styles: { align: 'right' },
    caption_title: 'Animal Class Hierarchy',
    caption_description: 'A class diagram of animals.',
  }),
};
