import type { Meta, StoryObj } from '@storybook/react-vite';
import Caption from './Caption';
import '../styles.css';

const meta = {
  title: 'Components/Caption',
  component: Caption,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Caption shown below a block, with a title and a description. Each line of the description becomes a paragraph.',
      },
    },
  },
  argTypes: {
    title: {
      name: 'Title',
      description: 'Title of the caption',
      control: 'text',
    },
    description: {
      name: 'Description',
      description: 'Text below the title. Line breaks are kept.',
      control: 'text',
    },
  },
} satisfies Meta<typeof Caption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Title and description',
  args: {
    title: 'Get a user',
    description: 'Uses plone.api to get a user by its username.',
  },
};

export const TitleOnly: Story = {
  name: 'Title only',
  args: {
    title: 'Get a user',
  },
};

export const DescriptionOnly: Story = {
  name: 'Description only',
  args: {
    description: 'Uses plone.api to get a user by its username.',
  },
};

export const MultipleLines: Story = {
  name: 'Description with several lines',
  args: {
    title: 'Get a user',
    description:
      'The first line.\nThe second line.\n\nA line after a blank line.',
  },
};
