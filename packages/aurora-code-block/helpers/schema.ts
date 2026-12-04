import type { JSONSchema } from '@plone/types';

/**
 * The style fields of a block: its width in the page, its alignment and its
 * size. Plone Aurora reads them at the root of the block's data, or in its
 * `styles`, where `@plonegovbr/volto-code-block` saves `align` and `size`.
 */
export const styleFields = ({
  size = true,
}: { size?: boolean } = {}): JSONSchema['properties'] => ({
  blockWidth: {
    title: 'Block width',
    widget: 'width',
    default: 'default',
    styleField: true,
  },
  align: {
    title: 'Alignment',
    widget: 'align',
    default: 'center',
    actions: ['left', 'right', 'center'],
    styleField: true,
  },
  ...(size
    ? {
        size: {
          title: 'Size',
          widget: 'size',
          default: 'l',
          styleField: true,
        },
      }
    : {}),
});

/** The caption fields, shared by the three blocks. */
export const captionFields = (): JSONSchema['properties'] => ({
  caption_title: {
    title: 'Title',
  },
  caption_description: {
    title: 'Description',
    widget: 'textarea',
  },
});
