import { useEffect, useRef } from 'react';

export default function VideoModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="site-dialog site-dialog--wide"
      aria-labelledby="video-dialog-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
      {...{ closedby: 'any' }}
    >
      <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
        <h1 id="video-dialog-title" className="h4 mb-0">
          Ola Shai Global Services Ltd Overview
        </h1>
        <button
          type="button"
          className="btn-close"
          aria-label="Close video modal"
          onClick={() => dialogRef.current?.close()}
        />
      </div>
      <div className="p-4 bg-dark text-white text-center">
        <img
          src="/img/ola-shai.jpg"
          alt="Ola Shai Global Services Ltd Banner"
          className="img-fluid mb-3"
          style={{ maxHeight: '340px', objectFit: 'contain' }}
        />
        <p className="mb-0 text-light">
          Over 20 years delivering safe, reliable electrical, power, civil, gas, and water
          engineering solutions across Lagos and Nigeria.
        </p>
      </div>
    </dialog>
  );
}
