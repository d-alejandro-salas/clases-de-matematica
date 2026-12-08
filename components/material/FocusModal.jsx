// components/material/FocusModal.jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useFloatingDrag, useTeacherMode } from './TeacherMode';

export default function FocusModal({ label, onClose, wide = false, done = false, children }) {
  const cardRef = useRef(null);
  const closeRef = useRef(null);
  const [show, setShow] = useState(false);
  const { teacher } = useTeacherMode();
  const { pos, savePos, onPointerDown, onClickCapture } = useFloatingDrag({
    storageKey: `focus_${label}`,
    enabled: teacher,
    deltaMode: true,
    ignoreInteractive: true,
  });

  useEffect(() => {
    const el = cardRef.current;
    const mj = window.MathJax;
    if (mj?.startup?.promise && el) {
      mj.startup.promise.then(() => mj.typesetPromise([el])).catch(() => {});
    }

    const raf = requestAnimationFrame(() => setShow(true));
    const onKey = (e) => e.key === 'Escape' && onClose();
    const prevOverflow = document.body.style.overflow;
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const offset = teacher && pos ? `translate3d(${pos.x}px, ${pos.y}px, 0)` : undefined;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Ejercicio enfocado: ${label}`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className={`fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center overflow-hidden bg-slate-900/80 p-4 backdrop-blur-sm transition-opacity duration-200 print:hidden ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        style={offset ? { transform: offset } : undefined}
        onClickCapture={onClickCapture}
        className={`flex max-h-[90vh] flex-col ${wide ? 'w-[min(94vw,64rem)]' : 'w-[min(94vw,46rem)]'}`}
      >
        <div
          ref={cardRef}
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => onPointerDown(e, cardRef.current)}
          className={`flex max-h-[90vh] flex-col overflow-y-auto rounded-2xl border-2 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.5)] transition-transform duration-200 sm:p-8 [&_figure_svg]:max-w-[360px] [&_h3]:text-xl [&_h4]:text-xl [&_ol]:text-[15px] [&_p]:text-base [&_summary]:text-base ${
            done ? 'border-emerald-500 bg-green-50' : 'border-slate-200 bg-white'
          } ${teacher ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'} ${
            show ? 'scale-100' : 'scale-[0.95]'
          }`}
        >
          {children}
        </div>
      </div>

      <div className="absolute top-4 right-4 flex gap-2">
        {teacher && pos && (pos.x !== 0 || pos.y !== 0) && (
          <button
            type="button"
            title="Volver al centro"
            aria-label="Recentrar"
            onClick={() => savePos({ x: 0, y: 0 })}
            className="size-10 cursor-pointer rounded-full bg-white text-[1.1rem] font-bold text-slate-900 shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:bg-slate-200"
          >
            ⌖
          </button>
        )}
        <button
          ref={closeRef}
          type="button"
          aria-label="Cerrar"
          onClick={onClose}
          className="size-10 cursor-pointer rounded-full bg-white text-[1.1rem] font-bold text-slate-900 shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:bg-slate-200"
        >
          ✕
        </button>
      </div>
    </div>,
    document.body,
  );
}
