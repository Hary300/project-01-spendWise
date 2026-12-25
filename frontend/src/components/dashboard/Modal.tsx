import type { ReactNode } from 'react';

interface ModalProps {
  children: ReactNode;
  onClose: () => void;
}
const Modal = ({ children, onClose }: ModalProps) => {
  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className='w-full max-w-md'
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
