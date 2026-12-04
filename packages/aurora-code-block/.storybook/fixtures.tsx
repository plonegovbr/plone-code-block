import type { Decorator } from '@storybook/react-vite';
import type { CSSProperties } from 'react';

export * from '../../code-block-core/.storybook/fixtures';

/** The width of Aurora's content column, from its theme. */
export const COLUMN = 'var(--default-container-width, 940px)';

/**
 * The style of Aurora's alignments and sizes, as `@plone/blocks` declares
 * them and the block adapter sets them on the block.
 */
const ALIGNMENTS: Record<string, CSSProperties> = {
  left: {
    '--block-float': 'left',
    '--block-margin':
      '0 var(--block-inline-gap, 1rem) var(--block-block-gap, 1rem) 0',
  } as CSSProperties,
  center: { '--block-float': 'none', '--block-margin': '0 auto' } as CSSProperties,
  right: {
    '--block-float': 'right',
    '--block-margin':
      '0 0 var(--block-block-gap, 1rem) var(--block-inline-gap, 1rem)',
  } as CSSProperties,
};

const SIZES: Record<string, CSSProperties> = {
  s: { '--block-size': 'var(--block-size-small, 25%)' } as CSSProperties,
  m: { '--block-size': 'var(--block-size-medium, 50%)' } as CSSProperties,
  l: { '--block-size': 'var(--block-size-large, 100%)' } as CSSProperties,
};

type BlockArgs = {
  data?: { '@type'?: string; styles?: { align?: string; size?: string } };
};

/**
 * Renders the story as a block of a page, as Aurora does: in `.app-slot` and
 * `.content-area`, where a theme sets its tokens and the add-on's content
 * styles apply, in a column of the content's width, and in the block's own
 * element, which carries the style of its alignment and size. A paragraph
 * follows the block, so a block aligned to a side shows the text flowing
 * next to it.
 */
export const withBlock: Decorator = (Story, { args }) => {
  const data = (args as BlockArgs).data ?? {};
  const { align = 'center', size } = data.styles ?? {};
  return (
    <div className="app-slot">
      <div className="content-area">
        <div style={{ width: COLUMN, maxWidth: '100%', marginInline: 'auto' }}>
          <div
            className={`block block-${data['@type']}`}
            data-style-align={align}
            data-style-size={size}
            style={{ ...ALIGNMENTS[align], ...(size ? SIZES[size] : {}) }}
          >
            <div className="block-inner-container">
              <Story />
            </div>
          </div>
          <p className="slate-p">
            The next block. A block aligned to the left or right floats on its
            side of the column, and this text flows next to it, as in Volto.
            The text goes on below the block when it is longer than the
            block, so the page uses the room the block leaves free.
          </p>
        </div>
      </div>
    </div>
  );
};
