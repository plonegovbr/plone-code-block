import {
  createSlatePlugin,
  ElementApi,
  KEYS,
  type AnyPluginConfig,
} from 'platejs';
import {
  getDefaultCodeBlockOptions,
  getGrammar,
} from '../../helpers/languages';
import {
  CodeBlockElementStatic,
  CodeLineElementStatic,
  CodeSyntaxLeafStatic,
} from './CodeBlockNodeStatic';
import { MermaidBlockElementStatic } from './MermaidBlockNodeStatic';
import { decorateWithPrism } from './prismDecorate';
import { resolveBlockStyleProps } from './styleProps';
import {
  CODE_BLOCK_TYPE,
  CODE_LINE_TYPE,
  CODE_SYNTAX_TYPE,
  MERMAID_BLOCK_TYPE,
  type TCodeBlockElement,
} from './types';

const CORE_CODE_KEYS = new Set<string>([
  KEYS.codeBlock,
  KEYS.codeLine,
  KEYS.codeSyntax,
]);

export const BasePrismCodeLinePlugin = createSlatePlugin({
  key: CODE_LINE_TYPE,
  node: {
    component: CodeLineElementStatic,
    isElement: true,
    isStrictSiblings: true,
    type: CODE_LINE_TYPE,
  },
});

export const BasePrismCodeSyntaxPlugin = createSlatePlugin({
  key: CODE_SYNTAX_TYPE,
  node: {
    component: CodeSyntaxLeafStatic,
    isLeaf: true,
    type: CODE_SYNTAX_TYPE,
  },
});

export const BasePrismCodeBlockPlugin = createSlatePlugin({
  key: CODE_BLOCK_TYPE,
  node: {
    component: CodeBlockElementStatic,
    isElement: true,
    type: CODE_BLOCK_TYPE,
  },
  inject: {
    isBlock: true,
    nodeProps: {
      transformProps: ({ element, props }) => {
        if (
          !element ||
          !ElementApi.isElement(element) ||
          element.type !== CODE_BLOCK_TYPE
        ) {
          return props;
        }
        const resolved = resolveBlockStyleProps(element, { withSize: true });
        return {
          ...props,
          ...resolved,
          style: {
            ...(props.style ?? {}),
            ...(resolved.style ?? {}),
          },
        };
      },
    },
  },
  decorate: ({ editor, entry }) => {
    const [node, path] = entry;
    if (!ElementApi.isElement(node)) return [];
    const { defaultLanguage } = getDefaultCodeBlockOptions();
    return decorateWithPrism(editor, [node, path], CODE_BLOCK_TYPE, (block) => {
      const lang = (block as TCodeBlockElement).language ?? defaultLanguage;
      return getGrammar(lang);
    });
  },
});

export const BaseMermaidBlockPlugin = createSlatePlugin({
  key: MERMAID_BLOCK_TYPE,
  node: {
    component: MermaidBlockElementStatic,
    isElement: true,
    type: MERMAID_BLOCK_TYPE,
  },
  inject: {
    isBlock: true,
    nodeProps: {
      transformProps: ({ element, props }) => {
        if (
          !element ||
          !ElementApi.isElement(element) ||
          element.type !== MERMAID_BLOCK_TYPE
        ) {
          return props;
        }
        const resolved = resolveBlockStyleProps(element, { withSize: false });
        return {
          ...props,
          ...resolved,
          style: {
            ...(props.style ?? {}),
            ...(resolved.style ?? {}),
          },
        };
      },
    },
  },
  decorate: ({ editor, entry }) => {
    const [node, path] = entry;
    if (!ElementApi.isElement(node)) return [];
    return decorateWithPrism(editor, [node, path], MERMAID_BLOCK_TYPE, () =>
      getGrammar('mermaid'),
    );
  },
});

export const BaseCodeBlockKit = [
  BasePrismCodeBlockPlugin,
  BaseMermaidBlockPlugin,
  BasePrismCodeLinePlugin,
  BasePrismCodeSyntaxPlugin,
];

/** Replaces core Plate's lowlight code block plugins in the renderer with ours. */
export const enhanceRendererPlugins = (
  plugins: AnyPluginConfig[],
): AnyPluginConfig[] => [
  ...plugins.filter((plugin) => !CORE_CODE_KEYS.has(plugin.key)),
  ...BaseCodeBlockKit,
];
