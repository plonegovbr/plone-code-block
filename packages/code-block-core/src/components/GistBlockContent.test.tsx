import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import GistBlockContent from './GistBlockContent';

vi.mock('react-gist', () => ({
  default: ({ id, file }: { id: string; file?: string }) => (
    <iframe title="gist" data-id={id} data-file={file} />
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

  it('embeds nothing without a Gist', () => {
    const { container } = render(<GistBlockContent caption_title="A title" />);
    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('.codeBlockCaption')).not.toBeNull();
  });
});
