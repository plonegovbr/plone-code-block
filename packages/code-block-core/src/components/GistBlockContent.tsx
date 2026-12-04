import Gist from 'react-gist';
import Caption from './Caption';
import type { GistBlockFields } from '../types';

export type GistBlockContentProps = Omit<GistBlockFields, 'styles'>;

/**
 * The published Gist block, without its layout: the Gist, or one of its files,
 * and the caption.
 */
const GistBlockContent = (props: GistBlockContentProps) => {
  const { gistId, file, caption_title, caption_description } = props;
  return (
    <>
      <div className="gistWrapper">
        {gistId && <Gist id={gistId} file={file || undefined} />}
      </div>
      {caption_title && (
        <Caption title={caption_title} description={caption_description} />
      )}
    </>
  );
};

export default GistBlockContent;
