import { render, screen } from '@testing-library/react';
import type { BlockEditProps, BlockViewProps } from '@plone/types';
import { describe, expect, it, vi } from 'vitest';
import GistBlockEdit from './GistBlockEdit';
import GistBlockView from './GistBlockView';

// The core tests the embed: here, what the block gives it.
vi.mock('@plonegovbr/code-block-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@plonegovbr/code-block-core')>()),
  GistBlockContent: (props: {
    gistId?: string;
    file?: string;
    caption_title?: string;
  }) => (
    <>
      <iframe title="gist" data-id={props.gistId} data-file={props.file} />
      <p>{props.caption_title}</p>
    </>
  ),
}));

describe('GistBlockView', () => {
  it('renders nothing without a Gist', () => {
    const { container } = render(
      <GistBlockView {...({ data: {} } as unknown as BlockViewProps)} />,
    );
    expect(container.innerHTML).toBe('');
  });

  it('embeds one file of the Gist, with the caption', () => {
    const { container } = render(
      <GistBlockView
        {...({
          data: { gistId: 'user/abc', file: 'a.py', caption_title: 'A title' },
        } as unknown as BlockViewProps)}
      />,
    );
    const iframe = container.querySelector('iframe');
    expect(iframe).toHaveAttribute('data-id', 'user/abc');
    expect(iframe).toHaveAttribute('data-file', 'a.py');
    expect(screen.getByText('A title')).toBeInTheDocument();
  });
});

describe('GistBlockEdit', () => {
  const edit = (data: Record<string, unknown>) =>
    render(
      <GistBlockEdit
        {...({
          block: 'g',
          data,
          onChangeBlock: vi.fn(),
        } as unknown as BlockEditProps)}
      />,
    );

  it('asks for a Gist in the block settings', () => {
    edit({});
    expect(
      screen.getByText('Enter the id of a GitHub Gist in the block settings.'),
    ).toBeInTheDocument();
  });

  it('covers the Gist, so that a click selects the block', () => {
    const { container } = edit({ gistId: 'user/abc' });
    expect(container.querySelector('iframe')).not.toBeNull();
    expect(
      container.querySelector('.block-gistBlock__overlay'),
    ).toHaveAttribute('aria-hidden', 'true');
  });
});
