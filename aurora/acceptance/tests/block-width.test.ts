import type { Locator } from '@playwright/test';
import { editDocument, ploneBlock, save, withBlocks } from './blocks';
import { createContent } from './content';
import { login } from './login';
import { expect, test } from './test';

/** The width the content of a block can take: its inner container's. */
const innerWidth = (block: Locator) =>
  block
    .locator('.block-inner-container')
    .first()
    .evaluate((element) => getComputedStyle(element).maxWidth);

/** The pixel width of a container width token where the block is. */
const tokenWidth = (block: Locator, token: string) =>
  block.evaluate((element, name) => {
    const probe = document.createElement('div');
    probe.style.width = `var(${name})`;
    element.parentElement!.append(probe);
    const width = getComputedStyle(probe).width;
    probe.remove();
    return width;
  }, token);

for (const [type, data] of [
  ['codeBlock', { code: 'print("hello")', language: 'python' }],
  ['mermaidBlock', { code: 'graph TD\n  Start --> Stop' }],
] as const) {
  test(`a ${type} keeps the block width chosen for it`, async ({
    page,
    request,
  }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
      transition: 'publish',
      bodyModifier: withBlocks([
        ploneBlock(type, { ...data, blockWidth: 'layout' }),
      ]),
    });

    await page.goto('/document');
    const block = page.locator(`.block-${type}`);
    const layoutWidth = await tokenWidth(block, '--layout-container-width');
    expect(layoutWidth).not.toBe(
      await tokenWidth(block, '--default-container-width'),
    );
    await expect.poll(() => innerWidth(block)).toBe(layoutWidth);

    // The editor keeps the width, and saves it.
    await login(page);
    await editDocument(page, '/document');
    const edited = page.locator(`[data-slate-editor] .block-${type}`);
    await expect.poll(() => innerWidth(edited)).toBe(layoutWidth);
    await save(page);
    await expect.poll(() => innerWidth(block)).toBe(layoutWidth);
  });
}
