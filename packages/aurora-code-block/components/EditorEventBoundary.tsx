import type { ReactNode, SyntheticEvent } from 'react';

const stop = (event: SyntheticEvent) => event.stopPropagation();

/**
 * Keeps clicks and keys inside a block's own field. Without it, the page
 * editor handles a click on the block by selecting it and taking the focus
 * back, so typing goes into a new paragraph instead of the field.
 */
const EditorEventBoundary = ({ children }: { children: ReactNode }) => (
  // eslint-disable-next-line jsx-a11y/no-static-element-interactions
  <div onClick={stop} onKeyDown={stop}>
    {children}
  </div>
);

export default EditorEventBoundary;
