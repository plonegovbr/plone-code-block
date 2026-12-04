import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';
import type { GistBlockFields } from '@plonegovbr/code-block-core';
import { GIST_FILE, GIST_ID, withBlock } from '../../../.storybook/fixtures';
import GistBlockView from './GistBlockView';

type Data = GistBlockFields & {
  '@type'?: string;
  styles?: { align?: string; size?: string };
};

// Aurora passes more props, which the view doesn't read.
const View = GistBlockView as unknown as (props: { data: Data }) => JSX.Element;

/**
 * The Gist Block on a page: a GitHub Gist, whole or one of its files, which
 * GitHub serves. The stories have the names and the data of the Volto
 * add-on's.
 */
const meta = {
  title: 'Public/Blocks/GistBlock',
  component: View,
  decorators: [withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    data: {
      '@type': 'gistBlock',
      gistId: GIST_ID,
      styles: { align: 'center', size: 'l' },
    },
  },
} satisfies Meta<typeof View>;

export default meta;
type Story = StoryObj<typeof meta>;

const withData = (data: Data) => ({ data: { ...meta.args.data, ...data } });

export const Default: Story = {};

export const CompleteGist: Story = {};

export const SingleFile: Story = { args: withData({ file: GIST_FILE }) };

export const WithCaption: Story = {
  args: withData({
    file: GIST_FILE,
    caption_title: 'Docker Compose Configuration',
    caption_description: 'The services of a Plone site, with Traefik.',
  }),
};

export const SizeSmall: Story = {
  args: withData({
    file: GIST_FILE,
    styles: { align: 'center', size: 's' },
    caption_title: 'Small Gist',
  }),
};

export const SizeMedium: Story = {
  args: withData({
    file: GIST_FILE,
    styles: { align: 'center', size: 'm' },
    caption_title: 'Medium Gist',
  }),
};

export const LeftAlignedSmall: Story = {
  args: withData({
    file: GIST_FILE,
    styles: { align: 'left', size: 's' },
    caption_title: 'Left-Aligned Small Gist',
  }),
};

export const RightAlignedMedium: Story = {
  args: withData({
    file: GIST_FILE,
    styles: { align: 'right', size: 'm' },
    caption_title: 'Right-Aligned Medium Gist',
  }),
};
