'use client';

import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface ModalProps {
  title: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
}

// Opens as a sheet from the bottom on phones and as a centered box on larger screens.
export function Modal({ title, onClose, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="modal-title"
      className="modal modal-bottom sm:modal-middle"
    >
      <div className="modal-box p-6 sm:p-7 bg-white dark:bg-[#16082E] border border-purple-200 dark:border-purple-500/40 shadow-2xl">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-purple-100 dark:border-purple-500/25">
          <h2
            id="modal-title"
            className="font-serif-display text-xl font-extrabold text-slate-900 dark:text-white"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            className="w-10 h-10 shrink-0 rounded-lg border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-slate-500 dark:text-purple-200 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
      <form method="dialog" className="modal-backdrop">
        <button aria-label="Close">Close</button>
      </form>
    </dialog>
  );
}
