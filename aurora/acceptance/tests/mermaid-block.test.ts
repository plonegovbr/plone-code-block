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

test.describe('Mermaid Diagram', () => {
  test('draws the diagram, with its caption', async ({ page, request }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
      transition: 'publish',
      bodyModifier: withBlocks([
        ploneBlock('mermaidBlock', {
          code: 'graph TD\n  Start --> Stop',
          caption_title: 'A flowchart',
        }),
      ]),
    });

    await page.goto('/document');
    const block = page.locator('.block-mermaidBlock');
    await expect(block.locator('.mermaidDiagram svg')).toBeVisible();
    await expect(block.locator('svg')).toContainText('Start');
    await expect(block.locator('.codeBlockCaption')).toContainText(
      'A flowchart',
    );
  });

  test('As editor I see the diagram while I type it', async ({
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
    await insertBlock(page, 'mermaid', 'Mermaid Diagram');

    const block = page.locator('.block-mermaidBlock');
    const firstLine = block.locator('.block-codeBlock__line').first();
    await firstLine.click();
    await page.keyboard.type('graph TD');
    await page.keyboard.press('Enter');
    await page.keyboard.type('  Start --> Stop');
    const preview = page.locator('[data-slate-editor] .mermaidDiagram svg');
    await expect(preview).toContainText('Stop');

    await save(page);
    await expect(
      page.locator('.block-mermaidBlock .mermaidDiagram svg'),
    ).toContainText('Stop');
  });

  test('draws a kanban board, as Mermaid 11 defines it', async ({
    page,
    request,
  }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'board',
      contentTitle: 'Board',
      transition: 'publish',
      bodyModifier: withBlocks([
        ploneBlock('mermaidBlock', {
          code: 'kanban\n  todo[To do]\n    release[Release]\n  done[Done]\n    pele[Pele]',
        }),
      ]),
    });

    await page.goto('/board');
    const diagram = page.locator('.block-mermaidBlock .mermaidDiagram svg.pele');
    await expect(diagram).toBeVisible();
    await expect(diagram).toContainText('Release');
    await expect(diagram).toContainText('Pele');
  });
});
