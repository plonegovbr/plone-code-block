import type { BlockEditProps } from '@plone/types';
import { useTranslation } from 'react-i18next';
import { GistBlockContent } from '@plonegovbr/code-block-core';
import type { GistBlockFields } from '@plonegovbr/code-block-core';

/**
 * The Gist block in the editor. The Gist is chosen in the block settings, and
 * a layer over it keeps its frame from taking the clicks that select the
 * block.
 */
const GistBlockEdit = (props: BlockEditProps) => {
  const data = (props.data ?? {}) as GistBlockFields;
  const { t } = useTranslation();

  if (!data.gistId) {
    return (
      <div className="block-gistBlock__frame block-gistBlock__empty">
        <p>
          {t('codeBlock.gistEmpty', {
            defaultValue:
              'Enter the id of a GitHub Gist in the block settings.',
          })}
        </p>
      </div>
    );
  }
  return (
    <div className="block-gistBlock__frame block-gistBlock__frame--edit">
      <GistBlockContent {...data} />
      <div className="block-gistBlock__overlay" aria-hidden="true" />
    </div>
  );
};

export default GistBlockEdit;
