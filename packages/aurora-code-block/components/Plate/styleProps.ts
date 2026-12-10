import type { CSSProperties } from 'react';
import config from '@plone/registry';
import type { StyleDefinition } from '@plone/types';
import type { TElement } from 'platejs';

type StyleAwareElement = TElement & {
  align?: string;
  size?: string;
  styles?: {
    align?: string;
    size?: string;
  };
};

const FALLBACK_ALIGNMENTS: StyleDefinition[] = [
  {
    name: 'left',
    label: 'Left',
    style: {
      '--block-float': 'left',
      '--block-margin':
        '0 var(--block-inline-gap, 1rem) var(--block-block-gap, 1rem) 0',
    },
  },
  {
    name: 'center',
    label: 'Center',
    style: {
      '--block-float': 'none',
      '--block-margin': '0 auto',
    },
  },
  {
    name: 'right',
    label: 'Right',
    style: {
      '--block-float': 'right',
      '--block-margin':
        '0 0 var(--block-block-gap, 1rem) var(--block-inline-gap, 1rem)',
    },
  },
];

const FALLBACK_SIZES: StyleDefinition[] = [
  {
    name: 's',
    label: 'Small',
    style: { '--block-size': 'var(--block-size-small, 25%)' },
  },
  {
    name: 'm',
    label: 'Medium',
    style: { '--block-size': 'var(--block-size-medium, 50%)' },
  },
  {
    name: 'l',
    label: 'Large',
    style: { '--block-size': 'var(--block-size-large, 100%)' },
  },
];

const findStyle = (
  definitions: StyleDefinition[] | undefined,
  fallback: StyleDefinition[],
  value: string,
): Record<string, string> | undefined => {
  const list = definitions?.length ? definitions : fallback;
  return list.find((item) => item.name === value)?.style as
    Record<string, string> | undefined;
};

/**
 * Resolves alignment and size style variables (`--block-float`,
 * `--block-margin`, `--block-size`) and `data-style-*` attributes for native
 * Plate `codeBlock` and `mermaidBlock` elements, matching Aurora's
 * `StyleFieldsPlugin` contract.
 */
export const resolveBlockStyleProps = (
  element: TElement,
  { withSize = true }: { withSize?: boolean } = {},
): {
  'data-style-align'?: string;
  'data-style-size'?: string;
  style?: CSSProperties;
} => {
  const node = element as StyleAwareElement;
  const align = node.align ?? node.styles?.align ?? 'center';
  const size = withSize ? (node.size ?? node.styles?.size ?? 'l') : undefined;

  const alignments = config?.blocks?.alignments as
    StyleDefinition[] | undefined;
  const sizes = config?.blocks?.sizes as StyleDefinition[] | undefined;

  const alignStyle = findStyle(alignments, FALLBACK_ALIGNMENTS, align);
  const sizeStyle = size ? findStyle(sizes, FALLBACK_SIZES, size) : undefined;

  const mergedStyle = {
    ...alignStyle,
    ...sizeStyle,
  } as CSSProperties;

  return {
    'data-style-align': align,
    ...(size ? { 'data-style-size': size } : {}),
    ...(Object.keys(mergedStyle).length > 0 ? { style: mergedStyle } : {}),
  };
};
