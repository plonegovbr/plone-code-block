import { PLONE_BLOCK_TYPE } from '@plone/helpers';
import { KEYS, NodeApi, type TElement, type Value } from 'platejs';
import {
  codeToLines,
  createCodeBlockElement,
  createMermaidBlockElement,
  resolveLanguageAlias,
} from '../components/Plate/codeBlockTransforms';
import { CODE_BLOCK_TYPE, MERMAID_BLOCK_TYPE } from '../components/Plate/types';

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

const asBoolean = (value: unknown): boolean | undefined =>
  typeof value === 'boolean' ? value : undefined;

const asNumber = (value: unknown): number | undefined =>
  typeof value === 'number' && Number.isFinite(value) ? value : undefined;

const asStyles = (
  value: unknown,
): { align?: string; size?: string } | undefined => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  const obj = value as Record<string, unknown>;
  const align = asString(obj.align);
  const size = asString(obj.size);
  return align || size
    ? { ...(align && { align }), ...(size && { size }) }
    : undefined;
};

/**
 * Converts a Volto or legacy Aurora `ploneBlock` `codeBlock` into a native
 * Plate `codeBlock` node, preserving all settings (language, style, line
 * numbers, wrap, starting line number, caption, width, align, size).
 */
export const migrateVoltoCodeBlockToPlate = (
  block: Record<string, unknown>,
): Value => {
  if (block['@type'] !== CODE_BLOCK_TYPE) return [];

  const styles = asStyles(block.styles);
  const code = asString(block.code) ?? '';
  const language = asString(block.language);
  const style = asString(block.style);
  const showLineNumbers = asBoolean(block.showLineNumbers);
  const wrapLongLines = asBoolean(block.wrapLongLines);
  const lineNbr = asNumber(block.lineNbr);
  const highlightLines = asString(block.highlightLines);
  const caption_title = asString(block.caption_title);
  const caption_description = asString(block.caption_description);
  const blockWidth = asString(block.blockWidth);
  const align = asString(block.align) ?? styles?.align;
  const size = asString(block.size) ?? styles?.size;

  return [
    createCodeBlockElement({
      code,
      ...(language && { language }),
      ...(style && { style }),
      ...(showLineNumbers !== undefined && { showLineNumbers }),
      ...(wrapLongLines !== undefined && { wrapLongLines }),
      ...(lineNbr !== undefined && { lineNbr }),
      ...(highlightLines && { highlightLines }),
      ...(caption_title && { caption_title }),
      ...(caption_description && { caption_description }),
      ...(blockWidth && { blockWidth }),
      ...(align && { align }),
      ...(size && { size }),
    }),
  ];
};

/**
 * Converts a Volto or legacy Aurora `ploneBlock` `mermaidBlock` into a native
 * Plate `mermaidBlock` node, preserving its diagram source, caption, width and
 * alignment.
 */
export const migrateVoltoMermaidBlockToPlate = (
  block: Record<string, unknown>,
): Value => {
  if (block['@type'] !== MERMAID_BLOCK_TYPE) return [];

  const styles = asStyles(block.styles);
  const code = asString(block.code) ?? '';
  const caption_title = asString(block.caption_title);
  const caption_description = asString(block.caption_description);
  const blockWidth = asString(block.blockWidth);
  const align = asString(block.align) ?? styles?.align;

  return [
    createMermaidBlockElement({
      code,
      ...(caption_title && { caption_title }),
      ...(caption_description && { caption_description }),
      ...(blockWidth && { blockWidth }),
      ...(align && { align }),
    }),
  ];
};

const convertCorePlateCodeBlock = (node: TElement): TElement => {
  const rawLang = asString((node as Record<string, unknown>).lang);
  const code = Array.isArray(node.children)
    ? node.children.map((child) => NodeApi.string(child)).join('\n')
    : '';
  const blockWidth = asString((node as Record<string, unknown>).blockWidth);

  if (rawLang?.toLowerCase() === 'mermaid') {
    return createMermaidBlockElement({
      code,
      ...(blockWidth && { blockWidth }),
    });
  }

  return createCodeBlockElement({
    code,
    ...(rawLang && { language: resolveLanguageAlias(rawLang) ?? rawLang }),
    ...(blockWidth && { blockWidth }),
  });
};

const migrateNode = (node: unknown): unknown => {
  if (!node || typeof node !== 'object') return node;
  const el = node as Record<string, unknown>;

  if (el.type === PLONE_BLOCK_TYPE && el['@type'] === CODE_BLOCK_TYPE) {
    return migrateVoltoCodeBlockToPlate(el)[0] ?? node;
  }
  if (el.type === PLONE_BLOCK_TYPE && el['@type'] === MERMAID_BLOCK_TYPE) {
    return migrateVoltoMermaidBlockToPlate(el)[0] ?? node;
  }
  if (el.type === KEYS.codeBlock) {
    return convertCorePlateCodeBlock(el as unknown as TElement);
  }
  if (
    (el.type === CODE_BLOCK_TYPE || el.type === MERMAID_BLOCK_TYPE) &&
    typeof el.code === 'string' &&
    (!Array.isArray(el.children) || el.children.length === 0)
  ) {
    return { ...el, children: codeToLines(el.code) };
  }
  if (Array.isArray(el.children)) {
    return { ...el, children: el.children.map(migrateNode) };
  }
  return node;
};

/**
 * Upgrades any legacy `ploneBlock` (`codeBlock`/`mermaidBlock`) or core Plate
 * `code_block` nodes inside a Plate document value into our native Plate
 * `codeBlock` and `mermaidBlock` elements.
 */
export const migratePlateValue = (value: Value): Value =>
  value.map(migrateNode) as Value;
