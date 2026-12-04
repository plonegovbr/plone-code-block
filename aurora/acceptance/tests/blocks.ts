import type { Page } from '@playwright/test';
import { expect } from './test';

declare global {
  interface Window {
    platePlaywrightAdapter?: {
      EDITABLE_TO_EDITOR?: WeakMap<HTMLElement, unknown>;
    };
  }
}

type Node = Record<string, unknown>;

/** A Plone block of the page editor, with the fields of its data. */
export const ploneBlock = (type: string, data: Node = {}): Node => ({
  type: 'ploneBlock',
  '@type': type,
  blockWidth: 'default',
  children: [{ text: '' }],
  ...data,
});

/**
 * Gives a Document the blocks of the page editor: its title, then `nodes`.
 * Use it as the `bodyModifier` of `createContent`.
 */
export const withBlocks =
  (nodes: Node[]) =>
  (body: Record<string, unknown>): Record<string, unknown> => ({
    ...body,
    blocks: {
      main: {
        '@type': 'plate',
        value: [
          { type: 'title', children: [{ text: String(body.title) }] },
          ...nodes,
        ],
      },
    },
    blocks_layout: { items: [] },
  });

/**
 * Opens the editor of the content at `path`, and waits until it takes input:
 * the editor that the server renders drops what is typed before it hydrates.
 */
export async function editDocument(page: Page, path: string) {
  await page.goto(`/@@edit${path}`);
  await expect(page.locator('[data-slate-editor]')).toBeVisible();
  await page.waitForFunction(() => {
    const editable = document.querySelector<HTMLElement>('[data-slate-editor]');
    return (
      !!editable &&
      !!window.platePlaywrightAdapter?.EDITABLE_TO_EDITOR?.has(editable)
    );
  });
}

/**
 * Adds a block at the end of the page with the slash menu: `query` is typed
 * after the slash, and `name` is the menu item.
 */
export async function insertBlock(page: Page, query: string, name: string) {
  const editor = page.locator('[data-slate-editor]');
  await editor.click();
  await expect(editor).toBeFocused();
  await page.keyboard.press('Control+End');
  await page.keyboard.press('Enter');
  await page.keyboard.type(`/${query}`);
  await page.getByRole('option', { name, exact: true }).click();
}

/** Saves the content, and waits for its view. */
export async function save(page: Page) {
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.waitForURL((url) => !url.pathname.startsWith('/@@edit'));
}
