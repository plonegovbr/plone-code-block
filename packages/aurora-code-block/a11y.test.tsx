import { render, waitFor } from '@testing-library/react';
import { axe } from 'jest-axe';
import { PlateRenderer } from '@plone/plate/components/editor';
import type { BlockEditProps, BlockViewProps } from '@plone/types';
import { Plate, PlateContent, usePlateEditor } from 'platejs/react';
import { describe, expect, it, vi } from 'vitest';
import GistBlockEdit from './components/Blocks/Gist/GistBlockEdit';
import GistBlockView from './components/Blocks/Gist/GistBlockView';
import { BaseCodeBlockKit } from './components/Plate/codeBlockBaseKit';
import {
  MermaidBlockPlugin,
  PrismCodeBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
} from './components/Plate/codeBlockKit';
import {
  createCodeBlockElement,
  createMermaidBlockElement,
} from './components/Plate/codeBlockTransforms';

vi.mock('mermaid/dist/mermaid.esm.mjs', () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn(async () => ({
      svg: '<svg role="img" aria-label="Diagram"></svg>',
    })),
  },
}));

vi.mock('react-gist', () => ({
  default: ({ id }: { id: string }) => (
    // eslint-disable-next-line jsx-a11y/iframe-has-title
    <iframe data-testid="gist-frame" id={`gist-${id}`} />
  ),
}));

const editProps = (data: Record<string, unknown>) =>
  ({ block: 'a', data, onChangeBlock: vi.fn() }) as unknown as BlockEditProps;

const EDITOR_PLUGINS = [
  PrismCodeBlockPlugin,
  MermaidBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
];

function EditorHarness({
  value,
}: {
  value: Array<
    | ReturnType<typeof createCodeBlockElement>
    | ReturnType<typeof createMermaidBlockElement>
  >;
}) {
  const editor = usePlateEditor({ plugins: EDITOR_PLUGINS, value });
  return (
    <Plate editor={editor}>
      <PlateContent aria-label="Document editor" />
    </Plate>
  );
}

describe('accessibility', () => {
  it('has no violations in the published Code block', async () => {
    const { container } = render(
      <PlateRenderer
        editorConfig={{ plugins: BaseCodeBlockKit }}
        value={[
          createCodeBlockElement({ code: 'x = 1', caption_title: 'A title' }),
        ]}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the Code block editor', async () => {
    const { container } = render(
      <EditorHarness
        value={[
          createCodeBlockElement({ code: 'x = 1', showLineNumbers: true }),
        ]}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the published Mermaid block', async () => {
    const { container } = render(
      <PlateRenderer
        editorConfig={{ plugins: BaseCodeBlockKit }}
        value={[
          createMermaidBlockElement({
            code: 'graph TD',
            caption_title: 'A diagram',
          }),
        ]}
      />,
    );
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the Mermaid block editor', async () => {
    const { container } = render(
      <EditorHarness
        value={[createMermaidBlockElement({ code: 'graph TD' })]}
      />,
    );
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the published Gist block', async () => {
    const { container } = render(
      <GistBlockView
        {...({
          data: { gistId: 'user/abc', caption_title: 'A Gist' },
        } as unknown as BlockViewProps)}
      />,
    );
    expect(container.querySelector('iframe')).toHaveAttribute(
      'title',
      'A Gist',
    );
    // jsdom has no cross-frame postMessage, so skip recursing inside the frame
    // while still checking the <iframe> element itself (e.g. frame-title).
    expect((await axe(container, { iframes: false })).violations).toEqual([]);
  });

  it('has no violations in the empty Gist block editor', async () => {
    const { container } = render(<GistBlockEdit {...editProps({})} />);
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the Gist block editor with a Gist', async () => {
    const { container } = render(
      <GistBlockEdit
        {...editProps({ gistId: 'user/abc', caption_title: 'A Gist' })}
      />,
    );
    expect((await axe(container, { iframes: false })).violations).toEqual([]);
  });
});
