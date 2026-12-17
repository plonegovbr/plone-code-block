import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { PlateRenderer } from '@plone/plate/components/editor';
import { KEYS, createSlateEditor, type AnyPluginConfig } from 'platejs';
import { Plate, PlateContent, usePlateEditor } from 'platejs/react';
import { describe, expect, it, vi } from 'vitest';
import plateEditorExtension from '../../config/plate-editor';
import { BaseCodeBlockKit, enhanceRendererPlugins } from './codeBlockBaseKit';
import {
  MermaidBlockPlugin,
  PrismCodeBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
  enhanceEditorPlugins,
} from './codeBlockKit';
import {
  createCodeBlockElement,
  createMermaidBlockElement,
  exitCodeContainer,
  getBlockCode,
  insertMermaidBlock,
  insertPrismCodeBlock,
  resolveLanguageAlias,
  togglePrismCodeBlock,
} from './codeBlockTransforms';
import { canFormatLanguage, formatCode } from './formatCode';
import {
  CODE_BLOCK_TYPE,
  CODE_LINE_TYPE,
  MERMAID_BLOCK_TYPE,
  type TCodeBlockElement,
  type TMermaidBlockElement,
} from './types';

vi.mock('mermaid/dist/mermaid.esm.mjs', () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn(async () => ({
      svg: '<svg role="img" aria-label="Diagram"><text>Flow</text></svg>',
    })),
  },
}));

const MINIMAL_EDITOR_PLUGINS = [
  PrismCodeBlockPlugin,
  MermaidBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
];

function TestPlateEditor({
  initialValue,
  onValueChange,
}: {
  initialValue: Array<TCodeBlockElement | TMermaidBlockElement>;
  onValueChange?: (value: unknown[]) => void;
}) {
  const editor = usePlateEditor({
    plugins: MINIMAL_EDITOR_PLUGINS,
    value: initialValue,
  });

  return (
    <Plate editor={editor} onChange={({ value }) => onValueChange?.(value)}>
      <PlateContent aria-label="Editor" />
    </Plate>
  );
}

describe('Published PlateRenderer (BaseCodeBlockKit)', () => {
  it('renders a Prism-highlighted code block with CSS line numbers, badge, caption, and copy button', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const node = createCodeBlockElement({
      code: 'from plone import api\nx = 1',
      language: 'python',
      style: 'light',
      showLineNumbers: true,
      lineNbr: 5,
      caption_title: 'Plone API',
      caption_description: 'Imports plone.api.',
      align: 'center',
      size: 'm',
    });

    const { container } = render(
      <PlateRenderer
        editorConfig={{ plugins: BaseCodeBlockKit }}
        value={[node]}
      />,
    );

    expect(container.querySelector('.code-block-wrapper.light')).not.toBeNull();
    expect(
      container.querySelector('.block-codeBlock__lang-badge'),
    ).toHaveTextContent('Python');
    const pre = container.querySelector('pre.block-codeBlock__pre--numbered');
    expect(pre).not.toBeNull();
    expect(pre).toHaveAttribute('data-start', '5');
    expect(container.querySelectorAll('.block-codeBlock__line')).toHaveLength(
      2,
    );
    expect(container.querySelector('.token.keyword')).toHaveTextContent('from');
    expect(container.querySelector('.codeBlockCaption')).toHaveTextContent(
      'Plone API',
    );
    expect(
      container.querySelector('[data-style-align="center"]'),
    ).not.toBeNull();
    expect(container.querySelector('[data-style-size="m"]')).not.toBeNull();

    const copyBtn = screen.getByRole('button', { name: 'Copy' });
    fireEvent.click(copyBtn);
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith('from plone import api\nx = 1'),
    );
    expect(copyBtn).toHaveTextContent('Copied');
  });

  it('highlights the lines it is asked to, by the numbers the reader sees', () => {
    const node = createCodeBlockElement({
      code: 'a = 1\nb = 2\nc = 3',
      language: 'python',
      lineNbr: 5,
      highlightLines: '5, 7',
    });

    const { container } = render(
      <PlateRenderer
        editorConfig={{ plugins: BaseCodeBlockKit }}
        value={[node]}
      />,
    );

    const lines = [...container.querySelectorAll('.block-codeBlock__line')];
    expect(lines.map((line) => line.textContent)).toEqual([
      'a = 1',
      'b = 2',
      'c = 3',
    ]);
    expect(
      lines.map((line) =>
        line.classList.contains('block-codeBlock__line--highlighted'),
      ),
    ).toEqual([true, false, true]);
  });

  it('highlights no line of a block without highlighted lines', () => {
    const node = createCodeBlockElement({ code: 'a = 1\nb = 2' });
    const { container } = render(
      <PlateRenderer
        editorConfig={{ plugins: BaseCodeBlockKit }}
        value={[node]}
      />,
    );
    expect(
      container.querySelector('.block-codeBlock__line--highlighted'),
    ).toBeNull();
  });

  it('makes code that scrolls sideways a named region the keyboard reaches', () => {
    const renderCode = (wrapLongLines: boolean) =>
      render(
        <PlateRenderer
          editorConfig={{ plugins: BaseCodeBlockKit }}
          value={[
            createCodeBlockElement({
              code: 'x = 1',
              language: 'python',
              wrapLongLines,
            }),
          ]}
        />,
      ).container.querySelector('pre');

    const scrolling = renderCode(false);
    expect(scrolling).toHaveAttribute('tabindex', '0');
    expect(scrolling).toHaveAttribute('role', 'region');
    expect(scrolling).toHaveAccessibleName('Python code');

    const wrapping = renderCode(true);
    expect(wrapping).not.toHaveAttribute('tabindex');
    expect(wrapping).not.toHaveAttribute('role');
  });

  it('renders a published Mermaid diagram and hides its Slate source lines', async () => {
    const node = createMermaidBlockElement({
      code: 'flowchart LR\n  A --> B',
      caption_title: 'My Diagram',
    });

    const { container } = render(
      <PlateRenderer
        editorConfig={{ plugins: BaseCodeBlockKit }}
        value={[node]}
      />,
    );

    const hiddenSource = container.querySelector('.block-mermaidBlock__source');
    expect(hiddenSource).toHaveAttribute('aria-hidden', 'true');
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    expect(container.querySelector('.codeBlockCaption')).toHaveTextContent(
      'My Diagram',
    );
  });
});

describe('Editable Plate CodeBlock and MermaidBlock', () => {
  it('highlights the lines of the block as it is edited', () => {
    const node = createCodeBlockElement({
      code: 'a = 1\nb = 2\nc = 3',
      language: 'python',
      lineNbr: 5,
      highlightLines: '6',
    });

    const { container } = render(<TestPlateEditor initialValue={[node]} />);

    const highlighted = container.querySelectorAll(
      '.block-codeBlock__line--highlighted',
    );
    expect(highlighted).toHaveLength(1);
    expect(highlighted[0]).toHaveTextContent('b = 2');
  });

  it('supports inline language search, theme/line-numbers/wrap toggles, and JSON formatting', async () => {
    const onValueChange = vi.fn();
    const node = createCodeBlockElement({
      code: '{"a":1,"b":2}',
      language: 'python',
      style: 'dark',
      showLineNumbers: true,
      wrapLongLines: true,
    });

    const { container } = render(
      <TestPlateEditor initialValue={[node]} onValueChange={onValueChange} />,
    );

    // Format button is hidden for Python
    expect(
      screen.queryByRole('button', { name: 'Format code' }),
    ).not.toBeInTheDocument();

    // Open searchable language combobox (portaled to document.body) and select JSON
    fireEvent.click(
      screen.getByRole('button', { name: /^Code block language/ }),
    );
    const search = screen.getByLabelText('Search language...');
    fireEvent.change(search, { target: { value: 'json' } });
    fireEvent.mouseDown(screen.getByRole('option', { name: /JSON/i }));

    // Format button now appears for JSON and pretty-prints the code
    const formatBtn = await screen.findByRole('button', {
      name: 'Format code',
    });
    fireEvent.click(formatBtn);

    await waitFor(() => {
      const lastValue = onValueChange.mock.calls.at(-1)?.[0] as
        TCodeBlockElement[] | undefined;
      expect(lastValue?.[0].language).toBe('json');
      expect(getBlockCode(lastValue![0])).toBe('{\n  "a": 1,\n  "b": 2\n}');
    });
    expect(container.querySelectorAll('.block-codeBlock__line')).toHaveLength(
      4,
    );

    // Toggle theme, line numbers, wrap
    fireEvent.click(
      screen.getByRole('button', { name: 'Switch to light theme' }),
    );
    await waitFor(() =>
      expect(
        container.querySelector('.code-block-wrapper.light'),
      ).not.toBeNull(),
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Toggle line numbers' }),
    );
    await waitFor(() =>
      expect(
        container.querySelector('.block-codeBlock__pre--numbered'),
      ).toBeNull(),
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Toggle wrap long lines' }),
    );
    await waitFor(() =>
      expect(container.querySelector('.wrapLongLines')).toBeNull(),
    );
  });

  it('switches Mermaid editor between Code & Preview, Preview, and Code modes', async () => {
    const node = createMermaidBlockElement({
      code: 'flowchart LR\n  A --> B',
    });

    const { container } = render(<TestPlateEditor initialValue={[node]} />);

    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );

    // Preview-only hides code editor visually while keeping diagram
    fireEvent.click(screen.getByRole('button', { name: 'Preview' }));
    expect(
      container.querySelector('.block-mermaidBlock__editor'),
    ).toHaveAttribute('data-hidden', 'true');
    expect(
      container.querySelector('.block-mermaidBlock__preview'),
    ).not.toBeNull();

    // Code-only unmounts preview and reveals code editor
    fireEvent.click(screen.getByRole('button', { name: 'Code' }));
    expect(
      container.querySelector('.block-mermaidBlock__editor'),
    ).not.toHaveAttribute('data-hidden');
    expect(container.querySelector('.block-mermaidBlock__preview')).toBeNull();

    // Code & Preview restores both
    fireEvent.click(screen.getByRole('button', { name: 'Code & Preview' }));
    expect(
      container.querySelector('.block-mermaidBlock__preview'),
    ).not.toBeNull();
  });
});

describe('Plate plugin extensions, slash menu, and transforms', () => {
  it('replaces core Plate code_block plugins and guards autoformatShortcuts and slash_command inside code/mermaid blocks', () => {
    const dummyAutoformat = {
      key: 'autoformatShortcuts',
      inputRules: [{ enabled: () => true }],
    } as unknown as AnyPluginConfig;
    const dummySlash = {
      key: KEYS.slashCommand,
      options: { triggerQuery: () => true },
    } as unknown as AnyPluginConfig;
    const corePlugins = [
      { key: KEYS.codeBlock },
      { key: KEYS.codeLine },
      { key: KEYS.codeSyntax },
      dummyAutoformat,
      dummySlash,
    ] as unknown as AnyPluginConfig[];

    const rendererResult = enhanceRendererPlugins(corePlugins);
    expect(rendererResult.map((p) => p.key)).not.toContain(KEYS.codeBlock);
    expect(rendererResult.map((p) => p.key)).toEqual(
      expect.arrayContaining([
        CODE_BLOCK_TYPE,
        MERMAID_BLOCK_TYPE,
        CODE_LINE_TYPE,
      ]),
    );

    const editorResult = enhanceEditorPlugins(corePlugins);
    expect(editorResult.map((p) => p.key)).not.toContain(KEYS.codeBlock);
    const guarded = editorResult.find(
      (p) => p.key === 'autoformatShortcuts',
    ) as unknown as {
      inputRules: Array<{ enabled: (ctx: { editor: unknown }) => boolean }>;
    };
    const guardedSlash = editorResult.find(
      (p) => p.key === KEYS.slashCommand,
    ) as unknown as {
      options: { triggerQuery: (editor: unknown) => boolean };
    };

    const editor = createSlateEditor({
      plugins: BaseCodeBlockKit,
      value: [
        { type: 'p', children: [{ text: 'hello' }] },
        createMermaidBlockElement({ code: 'A --> B' }),
      ],
    });
    editor.selection = {
      anchor: { path: [0, 0], offset: 0 },
      focus: { path: [0, 0], offset: 0 },
    };
    expect(guarded.inputRules[0].enabled({ editor })).toBe(true);
    expect(guardedSlash.options.triggerQuery(editor)).toBe(true);

    editor.selection = {
      anchor: { path: [1, 0, 0], offset: 0 },
      focus: { path: [1, 0, 0], offset: 0 },
    };
    expect(guarded.inputRules[0].enabled({ editor })).toBe(false);
    expect(guardedSlash.options.triggerQuery(editor)).toBe(false);
  });

  it('replaces core code_block in slashMenu.extendGroups with Code Block and Mermaid Diagram', () => {
    const groups = [
      {
        group: 'Text blocks',
        items: [
          { value: 'h2', label: 'Heading 2', onSelect: vi.fn() },
          { value: KEYS.codeBlock, label: 'Code Block', onSelect: vi.fn() },
        ],
      },
    ];

    const extended = plateEditorExtension.slashMenu!.extendGroups!(
      groups as never,
      {} as never,
      {
        hasTitleBlock: true,
        t: ((_key: string, opts?: { defaultValue?: string }) =>
          opts?.defaultValue ?? '') as never,
      },
    );

    const values = extended[0].items.map((item) => item.value);
    expect(values).toEqual(['h2', CODE_BLOCK_TYPE, MERMAID_BLOCK_TYPE]);
    expect(values).not.toContain(KEYS.codeBlock);
  });

  it('resolves language aliases, formats JSON, and supports insert/toggle/exit transforms', () => {
    expect(resolveLanguageAlias('py')).toBe('python');
    expect(resolveLanguageAlias('js')).toBe('javascript');
    expect(resolveLanguageAlias('sh')).toBe('bash');
    expect(resolveLanguageAlias('ts')).toBe('typescript');
    expect(canFormatLanguage('json')).toBe(true);
    expect(canFormatLanguage('python')).toBe(false);
    expect(formatCode('{"ok":true}', 'json')).toBe('{\n  "ok": true\n}');
    expect(formatCode('{invalid', 'json')).toBeNull();

    const editor = createSlateEditor({
      plugins: BaseCodeBlockKit,
      value: [{ type: 'p', children: [{ text: 'print(1)' }] }],
    });
    editor.selection = {
      anchor: { path: [0, 0], offset: 0 },
      focus: { path: [0, 0], offset: 0 },
    };

    togglePrismCodeBlock(editor);
    expect((editor.children[0] as TCodeBlockElement).type).toBe(
      CODE_BLOCK_TYPE,
    );

    exitCodeContainer(editor);
    expect(editor.children).toHaveLength(2);
    expect((editor.children[1] as { type: string }).type).toBe('p');

    insertMermaidBlock(editor);
    expect(
      editor.children.some(
        (node) => (node as { type: string }).type === MERMAID_BLOCK_TYPE,
      ),
    ).toBe(true);

    insertPrismCodeBlock(editor, { language: 'bash' });
    expect(
      editor.children.some(
        (node) =>
          (node as TCodeBlockElement).type === CODE_BLOCK_TYPE &&
          (node as TCodeBlockElement).language === 'bash',
      ),
    ).toBe(true);
  });

  it('converts Markdown fences (```js and ```mermaid) and exits cleanly via Shift+Enter (insertSoftBreak)', () => {
    const editor = createSlateEditor({
      plugins: [
        PrismCodeBlockPlugin,
        MermaidBlockPlugin,
        PrismCodeLinePlugin,
        PrismCodeSyntaxPlugin,
      ],
      value: [{ type: 'p', children: [{ text: '```js' }] }],
    });
    editor.selection = {
      anchor: { path: [0, 0], offset: 5 },
      focus: { path: [0, 0], offset: 5 },
    };

    editor.tf.insertText(' ');
    expect((editor.children[0] as TCodeBlockElement).type).toBe(
      CODE_BLOCK_TYPE,
    );
    expect((editor.children[0] as TCodeBlockElement).language).toBe(
      'javascript',
    );

    editor.tf.insertText('// hi');
    expect(getBlockCode(editor.children[0] as TCodeBlockElement)).toBe('// hi');

    // Shift+Enter (insertSoftBreak) exits into a new paragraph below
    editor.tf.insertSoftBreak();
    expect(editor.children).toHaveLength(2);
    expect((editor.children[1] as { type: string }).type).toBe('p');

    // Typing ```mermaid + Space in the exited paragraph converts it to mermaidBlock
    editor.tf.insertText('```mermaid');
    editor.tf.insertText(' ');
    expect((editor.children[1] as TMermaidBlockElement).type).toBe(
      MERMAID_BLOCK_TYPE,
    );
  });
});
