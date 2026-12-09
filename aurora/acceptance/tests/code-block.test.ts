import {
  editDocument,
  insertBlock,
  ploneBlock,
  save,
  withBlocks,
} from './blocks';
import { createContent } from './content';
import { login } from './login';
import { expect, test } from './test';

const CODE = 'from plone import api\n\nuser = api.user.get(username="admin")';

test.describe('Code Block', () => {
  test('shows the code highlighted, with line numbers, copy button and a caption', async ({
    page,
    request,
  }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
      transition: 'publish',
      bodyModifier: withBlocks([
        ploneBlock('codeBlock', {
          code: CODE,
          language: 'python',
          style: 'light',
          showLineNumbers: true,
          caption_title: 'Get a user',
        }),
      ]),
    });

    await page.goto('/document');
    const block = page.locator('.block-codeBlock');
    await expect(block.locator('.code-block-wrapper.light')).toBeVisible();
    await expect(block.locator('.token.keyword').first()).toHaveText('from');
    await expect(block.locator('.block-codeBlock__line')).toHaveCount(3);
    await expect(block.getByRole('button', { name: 'Copy' })).toBeVisible();
    await expect(block.locator('.codeBlockCaption')).toContainText(
      'Get a user',
    );
  });

  test('keeps a Code Block saved by Volto as this block', async ({
    page,
    request,
  }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'volto',
      contentTitle: 'Volto document',
      transition: 'publish',
      bodyModifier: (body) => ({
        ...body,
        blocks: {
          title: { '@type': 'title' },
          code: {
            '@type': 'codeBlock',
            code: CODE,
            language: 'python',
            style: 'light',
          },
        },
        blocks_layout: { items: ['title', 'code'] },
      }),
    });

    await page.goto('/volto');
    const block = page.locator('.block-codeBlock');
    await expect(block.locator('.code-block-wrapper.light')).toBeVisible();
    await expect(block.locator('.token.keyword').first()).toHaveText('from');
  });

  test('As editor I can add a Code Block, switch language inline, and type code', async ({
    page,
    request,
  }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
    });
    await login(page);

    await editDocument(page, '/document');
    await insertBlock(page, 'code', 'Code Block');

    const block = page.locator('.block-codeBlock');
    await expect(
      block.getByRole('button', { name: 'Code block language' }),
    ).toBeVisible();

    const firstLine = block.locator('.block-codeBlock__line').first();
    await firstLine.click();
    await page.keyboard.type('def answer():');
    await page.keyboard.press('Enter');
    await page.keyboard.type('    return 42');
    await expect(block.locator('pre')).toHaveCSS('font-family', /monospace/);
    // The settings of the new block also open in Aurora's sidebar.
    await expect(page.locator('#sidebar').getByLabel('Language')).toBeVisible();

    await save(page);
    const view = page.locator('.block-codeBlock code');
    await expect(view).toContainText('def answer():');
    await expect(view).toContainText('return 42');
    await expect(view.locator('.token.keyword').first()).toHaveText('def');
  });
});
