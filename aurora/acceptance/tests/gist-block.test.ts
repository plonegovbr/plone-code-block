import { editDocument, insertBlock, ploneBlock, withBlocks } from './blocks';
import { createContent } from './content';
import { login } from './login';
import { expect, test } from './test';

const GIST_ID = '0123456789abcdef';

test.describe('Gist Block', () => {
  test('embeds the Gist', async ({ page, request }) => {
    // Serves the Gist, so the test does not depend on GitHub.
    await page
      .context()
      .route(`https://gist.github.com/${GIST_ID}.js*`, (route) =>
        route.fulfill({
          contentType: 'text/javascript',
          body: `document.write('<div class="gist">print("Hello")</div>')`,
        }),
      );
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
      transition: 'publish',
      bodyModifier: withBlocks([
        ploneBlock('gistBlock', {
          gistId: GIST_ID,
          caption_title: 'Hello',
        }),
      ]),
    });

    await page.goto('/document');
    const block = page.locator('.block-gistBlock');
    await expect(
      block.frameLocator(`#gist-${GIST_ID}`).locator('.gist'),
    ).toHaveText('print("Hello")');
    await expect(block.locator('.codeBlockCaption')).toContainText('Hello');
  });

  test('As editor I am told where to enter the Gist', async ({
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
    await insertBlock(page, 'gist', 'Gist Block');

    await expect(
      page.getByText('Enter the id of a GitHub Gist in the block settings.'),
    ).toBeVisible();
    await expect(page.getByLabel(/Gist id/i)).toBeVisible();
  });
});
