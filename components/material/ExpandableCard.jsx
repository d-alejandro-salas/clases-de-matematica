// components/material/ExpandableCard.jsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useFloatingDrag, useTeacherMode } from './TeacherMode';

const CARD = 'space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm';

function ZoomOverlay({ label, onClose, children }) {
  const cardRef = useRef(null);
  const closeRef = useRef(null);
  const [show, setShow] = useState(false);
  const { teacher } = useTeacherMode();
  const { pos, savePos, onPointerDown, onClickCapture } = useFloatingDrag({
    storageKey: `zoom_${label}`,
    enabled: teacher,
    deltaMode: true,
    ignoreInteractive: true,
  });

  useEffect(() => {
    const el = cardRef.current;
    const fit = () => {
      el.style.zoom = 1;
      el.style.zoom = Math.min((innerWidth * 0.9) / el.offsetWidth, (innerHeight * 0.9) / el.offsetHeight, 3);
    };
    const mj = window.MathJax;
    const typeset = mj?.startup?.promise ? mj.startup.promise.then(() => mj.typesetPromise([el])) : Promise.resolve();
    typeset.then(fit, fit);
    fit();

    const raf = requestAnimationFrame(() => setShow(true));
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const offset = teacher && pos ? `translate3d(${pos.x}px, ${pos.y}px, 0)` : undefined;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className={`fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center overflow-hidden bg-slate-900/80 backdrop-blur-sm transition-opacity duration-300 print:hidden ${show ? 'opacity-100' : 'opacity-0'}`}
    >
      <div style={offset ? { transform: offset } : undefined} onClickCapture={onClickCapture}>
        <div
          ref={cardRef}
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => onPointerDown(e, cardRef.current)}
          className={`${CARD} w-[28rem] max-w-none flex-none shadow-[0_25px_60px_rgba(0,0,0,0.5)] transition-transform duration-300 ${
            teacher ? 'cursor-grab active:cursor-grabbing select-none' : 'cursor-default'
          } ${show ? 'scale-100' : 'scale-[0.94]'}`}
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

export default function ExpandableCard({ label, children }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <div
        ref={triggerRef}
        role="button"
        tabIndex={0}
        title="Click para ampliar"
        aria-label={`Ampliar: ${label}`}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={`${CARD} cursor-zoom-in transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,99,235,0.18)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
      >
        {children}
      </div>
      {open && <ZoomOverlay label={label} onClose={close}>{children}</ZoomOverlay>}
    </>
  );
}