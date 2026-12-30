import { useEffect, useRef, type ReactNode } from 'react';

interface ModalProps {
  children: ReactNode;
  label: string;
  onClose: () => void;
}
const Modal = ({ children, label, onClose }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();

    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-modal='true'
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className='fixed inset-0 m-0 h-full w-full max-h-full max-w-full border-0 bg-transparent p-4 backdrop:bg-black/50'
    >
      <div
        className='flex min-h-full w-full items-center justify-center'
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className='w-full max-w-md'>{children}</div>
      </div>
    </dialog>
  );
};

export default Modal;
