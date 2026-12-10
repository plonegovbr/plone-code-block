import { KEYS, type AnyPluginConfig, type SlateEditor } from 'platejs';
import { toPlatePlugin } from 'platejs/react';
import {
  BaseMermaidBlockPlugin,
  BasePrismCodeBlockPlugin,
  BasePrismCodeLinePlugin,
  BasePrismCodeSyntaxPlugin,
} from './codeBlockBaseKit';
import {
  CodeBlockElement,
  CodeLineElement,
  CodeSyntaxLeaf,
} from './CodeBlockNode';
import { MermaidBlockElement } from './MermaidBlockNode';
import { CodeBlockSidebarPlugin } from './SidebarSettingsPlugin';
import {
  exitCodeContainer,
  isInCodeContainer,
  togglePrismCodeBlock,
  withCodeBlockBehavior,
} from './codeBlockTransforms';

const CORE_CODE_KEYS = new Set<string>([
  KEYS.codeBlock,
  KEYS.codeLine,
  KEYS.codeSyntax,
]);

export const PrismCodeLinePlugin = toPlatePlugin(
  BasePrismCodeLinePlugin,
).withComponent(CodeLineElement);

export const PrismCodeSyntaxPlugin = toPlatePlugin(
  BasePrismCodeSyntaxPlugin,
).withComponent(CodeSyntaxLeaf);

export const PrismCodeBlockPlugin = toPlatePlugin(BasePrismCodeBlockPlugin)
  .withComponent(CodeBlockElement)
  .overrideEditor(({ editor, tf }) => withCodeBlockBehavior({ editor, tf }))
  .extend({
    handlers: {
      onKeyDown: ({ editor, event }) => {
        if (
          (event.metaKey || event.ctrlKey || event.shiftKey) &&
          event.key === 'Enter' &&
          isInCodeContainer(editor)
        ) {
          event.preventDefault();
          event.stopPropagation();
          exitCodeContainer(editor);
        }
      },
    },
    shortcuts: {
      exit: {
        keys: 'mod+enter',
        handler: ({ editor }) => {
          if (isInCodeContainer(editor)) {
            exitCodeContainer(editor);
            return true;
          }
          return false;
        },
      },
      toggle: {
        keys: 'mod+alt+8',
        handler: ({ editor }) => {
          togglePrismCodeBlock(editor);
        },
      },
    },
  });

export const MermaidBlockPlugin = toPlatePlugin(
  BaseMermaidBlockPlugin,
).withComponent(MermaidBlockElement);

export const CodeBlockKit = [
  PrismCodeBlockPlugin,
  MermaidBlockPlugin,
  PrismCodeLinePlugin,
  PrismCodeSyntaxPlugin,
  CodeBlockSidebarPlugin,
];

/**
 * Prevents Plate's `autoformatShortcuts` (smart quotes, em-dash, arrows like
 * `-->`, comparisons like `!=`/`==`) from mutating code or Mermaid syntax.
 */
const guardAutoformatPlugin = (plugin: AnyPluginConfig): AnyPluginConfig => {
  if (plugin.key !== 'autoformatShortcuts') return plugin;
  const rules = (
    plugin as {
      inputRules?: Array<{
        enabled?: (ctx: { editor: SlateEditor }) => boolean;
      }>;
    }
  ).inputRules;
  if (!Array.isArray(rules)) return plugin;

  return {
    ...plugin,
    inputRules: rules.map((rule) => ({
      ...rule,
      enabled: (ctx: { editor: SlateEditor }) =>
        !isInCodeContainer(ctx.editor) && (rule.enabled?.(ctx) ?? true),
    })),
  } as AnyPluginConfig;
};

/**
 * Prevents Plate's `SlashPlugin` (`slash_command`) from opening the slash
 * menu when typing `/` (comments, URLs, division) inside `codeBlock` or
 * `mermaidBlock`.
 */
const guardSlashPlugin = (plugin: AnyPluginConfig): AnyPluginConfig => {
  if (plugin.key !== KEYS.slashCommand) return plugin;
  const options = (
    plugin as {
      options?: { triggerQuery?: (editor: SlateEditor) => boolean };
    }
  ).options;
  const prevQuery = options?.triggerQuery;
  return {
    ...plugin,
    options: {
      ...options,
      triggerQuery: (editor: SlateEditor) =>
        !isInCodeContainer(editor) && (prevQuery ? prevQuery(editor) : true),
    },
  } as AnyPluginConfig;
};

/**
 * Replaces core Plate's `code_block` plugins with our Prism-backed `codeBlock`
 * and `mermaidBlock` plugins, guards text autoformat and slash-menu triggers
 * inside them, and attaches the Aurora `#sidebar` settings portal.
 */
export const enhanceEditorPlugins = (
  plugins: AnyPluginConfig[],
): AnyPluginConfig[] => [
  ...plugins
    .filter((plugin) => !CORE_CODE_KEYS.has(plugin.key))
    .map((plugin) => guardSlashPlugin(guardAutoformatPlugin(plugin))),
  ...CodeBlockKit,
];
