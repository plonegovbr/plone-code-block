import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import GistBlockContent from './GistBlockContent';

vi.mock('react-gist', () => ({
  default: ({ id, file }: { id: string; file?: string }) => (
    // No title, as react-gist renders it.
    // eslint-disable-next-line jsx-a11y/iframe-has-title
    <iframe data-id={id} data-file={file} />
  ),
}));

describe('GistBlockContent', () => {
  it('embeds the Gist', () => {
    const { container } = render(<GistBlockContent gistId="user/abc" />);
    const iframe = container.querySelector('.gistWrapper iframe');
    expect(iframe?.getAttribute('data-id')).toBe('user/abc');
    expect(iframe?.hasAttribute('data-file')).toBe(false);
  });

  it('embeds one file of the Gist', () => {
    const { container } = render(
      <GistBlockContent gistId="user/abc" file="a.py" />,
    );
    expect(container.querySelector('iframe')?.getAttribute('data-file')).toBe(
      'a.py',
    );
  });

  it('names the frame of the Gist after its caption', () => {
    const { container } = render(
      <GistBlockContent gistId="user/abc" caption_title="Compose file" />,
    );
    expect(container.querySelector('iframe')?.title).toBe('Compose file');
  });

  it('names the frame of the Gist after its file, without a caption', () => {
    const { container, rerender } = render(
      <GistBlockContent gistId="user/abc" />,
    );
    expect(container.querySelector('iframe')?.title).toBe(
      'GitHub Gist user/abc',
    );
    rerender(<GistBlockContent gistId="user/abc" file="a.py" />);
    expect(container.querySelector('iframe')?.title).toBe('GitHub Gist a.py');
  });

  it('embeds nothing without a Gist', () => {
    const { container } = render(<GistBlockContent caption_title="A title" />);
    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('.codeBlockCaption')).not.toBeNull();
  });
});
