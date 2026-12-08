// components/material/CardShell.jsx
'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import { useProgress } from './ProgressProvider';
import { CheckButton } from './ExerciseCard';
import FocusModal from './FocusModal';

const FocusContext = createContext({ inModal: false, openFocus: null });
const FOCUS_IGNORE = 'button, a, summary, input, select, textarea, label, details[open] > div';

/** Contenedor de la tarjeta: estado 'resuelto' + enfoque ampliado al hacer clic. */
export function CardShell({ id, children }) {
  const { isDone } = useProgress();
  const { inModal } = useContext(FocusContext);
  const [focused, setFocused] = useState(false);
  const done = isDone(id);

  const openFocus = useCallback(() => setFocused(true), []);
  const closeFocus = useCallback(() => setFocused(false), []);

  const handleClick = (e) => {
    if (inModal) return;
    if (e.target.closest(FOCUS_IGNORE)) return;
    if (window.getSelection()?.toString()) return;
    setFocused(true);
  };

  if (inModal) {
    return <div className="flex flex-col">{children}</div>;
  }

  return (
    <FocusContext.Provider value={{ inModal: false, openFocus }}>
      <li
        id={`card_${id}`}
        onClick={handleClick}
        className={`flex max-w-[32rem] min-w-0 flex-[1_1_22rem] scroll-mt-8 cursor-zoom-in flex-col rounded-xl border p-5 shadow-sm transition duration-200 hover:shadow-md print:break-inside-avoid print:shadow-none ${
          done ? 'border-emerald-500 bg-green-50' : 'border-slate-200 bg-white'
        }`}
      >
        {children}
      </li>

      {focused && (
        <FocusModal label={id} done={done} onClose={closeFocus}>
          <FocusContext.Provider value={{ inModal: true, openFocus: null }}>
            <div className="flex flex-col">{children}</div>
          </FocusContext.Provider>
        </FocusModal>
      )}
    </FocusContext.Provider>
  );
}

export function ExerciseCheck({ id }) {
  const { isDone, toggle } = useProgress();
  const { inModal, openFocus } = useContext(FocusContext);

  return (
    <div className="flex shrink-0 items-center gap-1.5 print:hidden">
      {!inModal && openFocus && (
        <button
          type="button"
          onClick={openFocus}
          title="Enfocar este ejercicio"
          aria-label="Enfocar ejercicio"
          className="grid size-7 cursor-zoom-in place-items-center rounded-full border border-slate-300 bg-white text-xs font-bold text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
        >
          ⤢
        </button>
      )}
      <CheckButton done={isDone(id)} onClick={() => toggle(id)} />
    </div>
  );
}
