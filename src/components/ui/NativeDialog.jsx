import React, { useEffect, useRef } from 'react';

/**
 * Accessible top-layer modal primitive backed by native HTML <dialog>.
 * Manages .showModal(), closedby="any", Escape cancel interception, and
 * pointerdown/pointerup backdrop dismissal for Safari parity.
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
    if (!dialog) return;

    dialog.setAttribute('closedby', 'any');

    if (isOpen) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
    } else if (dialog.open) {
      dialog.close();
    }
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
