import { useEffect, useRef } from 'react';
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
  const wrapper = useRef<HTMLDivElement>(null);
  const title = caption_title || `GitHub Gist ${file || gistId}`;

  // The frame of the Gist needs a name, which react-gist doesn't give it, so
  // that a screen reader can tell what the frame holds.
  useEffect(() => {
    wrapper.current?.querySelector('iframe')?.setAttribute('title', title);
  }, [title, gistId, file]);

  return (
    <>
      <div className="gistWrapper" ref={wrapper}>
        {gistId && <Gist id={gistId} file={file || undefined} />}
      </div>
      {caption_title && (
        <Caption title={caption_title} description={caption_description} />
      )}
    </>
  );
};

export default GistBlockContent;
