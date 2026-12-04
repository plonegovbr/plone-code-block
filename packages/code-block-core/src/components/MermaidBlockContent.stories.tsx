import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  MERMAID_CLASS_DIAGRAM,
  MERMAID_FLOWCHART,
  MERMAID_PIE_CHART,
  MERMAID_SEQUENCE,
} from '../../.storybook/fixtures';
import MermaidBlockContent from './MermaidBlockContent';
import '../styles.css';

/**
 * The published diagram of the Mermaid block, in both add-ons, drawn from
 * its definition once Mermaid loads, with the caption.
 */
const meta = {
  title: 'Components/MermaidBlockContent',
  component: MermaidBlockContent,
  tags: ['autodocs'],
  args: { code: MERMAID_SEQUENCE },
} satisfies Meta<typeof MermaidBlockContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sequence: Story = {};

export const Flowchart: Story = { args: { code: MERMAID_FLOWCHART } };

export const ClassDiagram: Story = { args: { code: MERMAID_CLASS_DIAGRAM } };

export const PieChart: Story = { args: { code: MERMAID_PIE_CHART } };

export const WithCaption: Story = {
  args: {
    caption_title: 'Communication Flow',
    caption_description: 'A conversation between Alice and John.',
  },
};
