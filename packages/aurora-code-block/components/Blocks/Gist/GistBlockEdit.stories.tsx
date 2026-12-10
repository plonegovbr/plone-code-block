import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';
import type { GistBlockFields } from '@plonegovbr/code-block-core';
import { GIST_FILE, GIST_ID, withBlock } from '../../../.storybook/fixtures';
import { expect } from '../../../.storybook/test';
import GistBlockEdit from './GistBlockEdit';

type Data = GistBlockFields & { '@type'?: string };

// Aurora passes more props, which the editor doesn't read.
const Edit = GistBlockEdit as unknown as (props: { data: Data }) => JSX.Element;

/**
 * The Gist Block in the page editor. The Gist is chosen in the block's
 * settings; until then, the block says so.
 */
const meta = {
  title: 'Edit/Blocks/GistBlock',
  component: Edit,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: { data: { '@type': 'gistBlock' } },
} satisfies Meta<typeof Edit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Enter the id of a GitHub Gist in the block settings.'),
    ).toBeVisible();
  },
};

export const WithGist: Story = {
  args: { data: { '@type': 'gistBlock', gistId: GIST_ID, file: GIST_FILE } },
};
