import React, { useEffect, useRef } from 'react';

let activeModalCount = 0;

function lockDocumentScroll() {
  activeModalCount += 1;
  document.documentElement.classList.add('tf-dialog-open');
}

function unlockDocumentScroll() {
  activeModalCount = Math.max(0, activeModalCount - 1);
  if (activeModalCount === 0) {
    document.documentElement.classList.remove('tf-dialog-open');
  }
}

/**
 * Accessible top-layer modal primitive backed by native HTML <dialog>.
 * Manages .showModal(), closedby="any", Escape cancel interception,
 * background scroll locking, and pointerdown/pointerup backdrop dismissal.
 */
export default function NativeDialog({
  isOpen,
  onClose,
  labelledBy,
  ariaLabel,
  className = '',
  children,
}) {
  const dialogRef = useRef(null);
  const pointerStartedOnBackdropRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    dialog.setAttribute('closedby', 'any');

    if (isOpen) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
      lockDocumentScroll();
      return () => {
        unlockDocumentScroll();
      };
    }

    if (dialog.open) {
      dialog.close();
    }
    return undefined;
  }, [isOpen]);

  const handleClose = () => {
    if (onClose) onClose();
  };

  const handleCancel = (e) => {
    e.preventDefault();
    if (onClose) onClose();
  };

  const handlePointerDown = (e) => {
    pointerStartedOnBackdropRef.current = e.target === dialogRef.current;
  };

  const handlePointerUp = (e) => {
    if (pointerStartedOnBackdropRef.current && e.target === dialogRef.current) {
      if (onClose) onClose();
    }
    pointerStartedOnBackdropRef.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      aria-label={!labelledBy ? ariaLabel : undefined}
      onClose={handleClose}
      onCancel={handleCancel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className={`tf-dialog ${className}`}
    >
      {isOpen ? children : null}
    </dialog>
  );
}
