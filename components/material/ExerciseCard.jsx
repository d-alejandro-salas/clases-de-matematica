// components/material/ExerciseCard.jsx
'use client';

import { useCallback, useState } from 'react';
import { useProgress } from './ProgressProvider';
import { OpenedContext, useCardOpened } from './CardOpened';
import FocusModal from './FocusModal';

export { useCardOpened };

const TONES = {
  blue:    { num: 'bg-blue-600',    tag: 'bg-blue-50 text-blue-600',       link: 'text-blue-600',    hover: 'hover:text-blue-600' },
  indigo:  { num: 'bg-indigo-600',  tag: 'bg-indigo-50 text-indigo-600',   link: 'text-indigo-600',  hover: 'hover:text-indigo-600' },
  slate:   { num: 'bg-slate-700',   tag: 'bg-blue-50 text-blue-600',       link: 'text-blue-600',    hover: 'hover:text-blue-600' },
  emerald: { num: 'bg-emerald-700', tag: 'text-emerald-800',               link: 'text-emerald-800', hover: 'hover:text-emerald-600' },
};

const FOCUS_IGNORE = 'button, a, summary, input, select, textarea, label, details[open] > div, .group\\/tip';

export function CheckButton({ done, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={done}
      className={`flex shrink-0 items-center gap-1 rounded-full border px-2.5 print:hidden py-1 text-[11px] font-bold transition ${
        done
          ? 'border-emerald-600 bg-emerald-500 text-white'
          : 'border-slate-300 bg-slate-100 text-slate-600 hover:border-emerald-500'
      }`}
    >
      <span>{done ? '✓' : '○'}</span>
      <span>{done ? 'Resuelto' : 'Pendiente'}</span>
    </button>
  );
}

function FocusBtn({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Enfocar este ejercicio"
      aria-label="Enfocar ejercicio"
      className="grid size-7 cursor-zoom-in place-items-center rounded-full border border-slate-300 bg-white text-xs font-bold text-slate-600 transition hover:border-blue-500 hover:text-blue-600 print:hidden"
    >
      ⤢
    </button>
  );
}

function ExerciseCardInner({
  id, n, tone, variant, tag, title, description, consigna, summary, children, inModal, onFocus,
}) {
  const { isDone, toggle } = useProgress();
  const [opened, setOpened] = useState(false);
  const done = isDone(id);
  const t = TONES[tone];

  const handleClick = (e) => {
    if (inModal) return;
    if (e.target.closest(FOCUS_IGNORE)) return;
    if (window.getSelection()?.toString()) return;
    onFocus();
  };

  if (variant === 'wide') {
    const Tag = inModal ? 'div' : 'li';
    return (
      <OpenedContext.Provider value>
        <Tag
          id={inModal ? undefined : `card_${id}`}
          onClick={handleClick}
          className={inModal ? 'space-y-4' : `space-y-4 rounded-xl border p-6 shadow-sm transition duration-200 cursor-zoom-in hover:shadow-md ${
            done ? 'border-emerald-500 bg-green-50' : 'border-slate-300 bg-white'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div className="flex items-center gap-2">
              <span className={`rounded px-2.5 py-1 font-mono text-xs font-bold text-white ${t.num}`}>#{n}</span>
              <span className={`text-sm font-bold tracking-wide uppercase ${t.tag}`}>{tag}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs text-emerald-800">
                {title}
              </span>
              {!inModal && <FocusBtn onClick={onFocus} />}
              <CheckButton done={done} onClick={() => toggle(id)} />
            </div>
          </div>
          {children}
        </Tag>
      </OpenedContext.Provider>
    );
  }

  const Tag = inModal ? 'div' : 'li';
  return (
    <OpenedContext.Provider value={opened}>
      <Tag
        id={inModal ? undefined : `card_${id}`}
        onClick={handleClick}
        className={inModal ? 'flex flex-col justify-between' : `flex flex-col justify-between rounded-xl border p-5 shadow-sm transition duration-200 cursor-zoom-in hover:shadow-md ${
          done ? 'border-emerald-500 bg-green-50' : 'border-slate-200 bg-white'
        }`}
      >
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`rounded px-2 py-0.5 font-mono text-xs font-bold text-white ${t.num}`}>#{n}</span>
              <span className={`rounded px-2 py-0.5 text-xs font-bold uppercase ${t.tag}`}>{tag}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {!inModal && <FocusBtn onClick={onFocus} />}
              <CheckButton done={done} onClick={() => toggle(id)} />
            </div>
          </div>

          <div className="flex items-start justify-between">
            <h4 className="font-mono text-lg font-bold text-slate-900">{title}</h4>
            {consigna && (
              <div className="group/tip relative" tabIndex={0}>
                <span className={`cursor-help text-[10px] font-bold text-slate-400 ${t.hover}`}>ℹ️ Consigna</span>
                <div className="pointer-events-none invisible absolute top-5 right-0 z-30 w-56 rounded bg-slate-900 p-2.5 text-[10px] text-white opacity-0 shadow-xl transition-[opacity,visibility] duration-200 group-focus-within/tip:visible group-focus-within/tip:opacity-100 group-hover/tip:visible group-hover/tip:opacity-100">
                  {consigna}
                </div>
              </div>
            )}
          </div>
          {description && <p className="mt-1 text-xs text-slate-500">{description}</p>}

          <details
            className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs"
            onToggle={(e) => e.currentTarget.open && setOpened(true)}
          >
            <summary className={`cursor-pointer font-bold ${t.link}`}>{summary}</summary>
            <div className="mt-2 space-y-1.5 text-slate-700">{children}</div>
          </details>
        </div>
      </Tag>
    </OpenedContext.Provider>
  );
}

export default function ExerciseCard({
  id, n, tone = 'blue', variant = 'compact',
  tag, title, description, consigna,
  summary = 'Ver Análisis Completo y Gráfica',
  children,
}) {
  const { isDone } = useProgress();
  const [focused, setFocused] = useState(false);
  const openFocus = useCallback(() => setFocused(true), []);
  const closeFocus = useCallback(() => setFocused(false), []);
  const props = { id, n, tone, variant, tag, title, description, consigna, summary };

  return (
    <>
      <ExerciseCardInner {...props} inModal={false} onFocus={openFocus}>
        {children}
      </ExerciseCardInner>
      {focused && (
        <FocusModal label={id} wide={variant === 'wide'} done={isDone(id)} onClose={closeFocus}>
          <ExerciseCardInner {...props} inModal={true}>
            {children}
          </ExerciseCardInner>
        </FocusModal>
      )}
    </>
  );
}
