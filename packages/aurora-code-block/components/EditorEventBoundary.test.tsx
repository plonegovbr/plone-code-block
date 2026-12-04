import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EditorEventBoundary from './EditorEventBoundary';

describe('EditorEventBoundary', () => {
  it('keeps clicks and keys away from the page editor', () => {
    const onClick = vi.fn();
    const onKeyDown = vi.fn();
    render(
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <div onClick={onClick} onKeyDown={onKeyDown}>
        <EditorEventBoundary>
          <textarea aria-label="Code" />
        </EditorEventBoundary>
      </div>,
    );
    const field = screen.getByRole('textbox', { name: 'Code' });

    fireEvent.click(field);
    fireEvent.keyDown(field, { key: 'Enter' });

    expect(onClick).not.toHaveBeenCalled();
    expect(onKeyDown).not.toHaveBeenCalled();
  });

  it('lets the field handle its own events', () => {
    const onKeyDown = vi.fn();
    render(
      <EditorEventBoundary>
        <textarea aria-label="Code" onKeyDown={onKeyDown} />
      </EditorEventBoundary>,
    );

    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Code' }), {
      key: 'Tab',
    });

    expect(onKeyDown).toHaveBeenCalledOnce();
  });
});
