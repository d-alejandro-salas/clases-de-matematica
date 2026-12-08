// components/material/TeacherMode.jsx
'use client';

import { Children, createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { LAYOUT_PREFIX, TEACHER_EVENT, isTeacherMode } from '@/lib/material/teacher-mode';

const WorkspaceContext = createContext(null);
export const useWorkspace = () => useContext(WorkspaceContext);

export function useTeacherMode() {
  const [teacher, setTeacher] = useState(false);
  const [rev, setRev] = useState(0);

  useEffect(() => {
    const sync = () => {
      setTeacher(isTeacherMode());
      setRev((r) => r + 1);
    };
    sync();
    window.addEventListener(TEACHER_EVENT, sync);
    return () => window.removeEventListener(TEACHER_EVENT, sync);
  }, []);

  return { teacher, rev };
}

export function useSavedJson(key, fallback) {
  const { teacher, rev } = useTeacherMode();
  const [val, setVal] = useState(fallback);
  const fallbackRef = useRef(fallback);

  useEffect(() => {
    const load = () => {
      let next = fallbackRef.current;
      if (teacher) {
        try {
          const raw = localStorage.getItem(LAYOUT_PREFIX + key);
          if (raw) next = JSON.parse(raw);
        } catch {}
      }
      setVal((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    load();
  }, [key, teacher, rev]);

  const save = useCallback(
    (updater) => {
      setVal((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        try {
          localStorage.setItem(LAYOUT_PREFIX + key, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [key],
  );

  return [val, save, teacher];
}

const INTERACTIVE = 'button, a, summary, input, select, textarea, label, details[open] > div';

/** Arrastre libre tipo ventana de Windows (guarda { x, y } en localStorage). */
export function useFloatingDrag({ storageKey, enabled, deltaMode = false, ignoreInteractive = true }) {
  const [pos, savePos] = useSavedJson(storageKey, null);
  const [livePos, setLivePos] = useState(null);
  const movedRef = useRef(false);
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  const onPointerDown = useCallback(
    (e, targetEl) => {
      if (!enabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
      if (ignoreInteractive && e.target.closest(INTERACTIVE)) return;
      const el = targetEl ?? e.currentTarget;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const startX = e.clientX;
      const startY = e.clientY;
      const originX = deltaMode ? (pos?.x ?? 0) : rect.left;
      const originY = deltaMode ? (pos?.y ?? 0) : rect.top;
      movedRef.current = false;
      let latest = null;
      let prevSelect = '';

      const onMove = (ev) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (!movedRef.current && Math.hypot(dx, dy) < 5) return;
        if (!movedRef.current) {
          movedRef.current = true;
          prevSelect = document.body.style.userSelect;
          document.body.style.userSelect = 'none';
          window.getSelection()?.removeAllRanges();
        }

        if (deltaMode) {
          latest = { x: Math.round(originX + dx), y: Math.round(originY + dy) };
        } else {
          const maxX = Math.max(8, window.innerWidth - rect.width - 8);
          const maxY = Math.max(8, window.innerHeight - 48);
          latest = {
            x: Math.round(Math.min(Math.max(8, originX + dx), maxX)),
            y: Math.round(Math.min(Math.max(8, originY + dy), maxY)),
          };
        }
        setLivePos(latest);
      };

      const stop = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', stop);
        window.removeEventListener('pointercancel', stop);
        cleanupRef.current = null;
        document.body.style.userSelect = prevSelect;
        if (latest) savePos(latest);
        setLivePos(null);
        setTimeout(() => { movedRef.current = false; }, 0);
      };

      cleanupRef.current?.();
      cleanupRef.current = stop;
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', stop);
      window.addEventListener('pointercancel', stop);
    },
    [enabled, deltaMode, ignoreInteractive, pos, savePos],
  );

  const onClickCapture = useCallback((e) => {
    if (movedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  return { pos: livePos ?? pos, savePos, onPointerDown, onClickCapture };
}

/** Enroque entre tarjetas hermanas (arrastrar una sobre otra dentro del mismo contenedor). */
export function useSwappableItems({ storageKey, ids }) {
  const [savedOrder, saveOrder, teacher] = useSavedJson(storageKey, null);
  const listRef = useRef(null);
  const movedRef = useRef(false);
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  const ordered = (() => {
    if (!teacher || !Array.isArray(savedOrder)) return ids;
    const set = new Set(ids);
    const kept = savedOrder.filter((id) => set.has(id));
    const missing = ids.filter((id) => !kept.includes(id));
    return [...kept, ...missing];
  })();

  const onPointerDown = useCallback(
    (e) => {
      if (!teacher || (e.pointerType === 'mouse' && e.button !== 0)) return;
      if (e.target.closest(INTERACTIVE)) return;
      const container = listRef.current;
      if (!container) return;

      const children = Array.from(container.children);
      const sourceEl = children.find((c) => c === e.target || c.contains(e.target));
      if (!sourceEl) return;
      const sourceIdx = children.indexOf(sourceEl);
      const sourceId = ordered[sourceIdx];
      if (!sourceId) return;

      const startX = e.clientX;
      const startY = e.clientY;
      movedRef.current = false;
      let targetEl = null;
      let targetId = null;
      let prevSelect = '';

      const clearStyles = () => {
        document.body.style.userSelect = prevSelect;
        sourceEl.style.opacity = '';
        sourceEl.style.outline = '';
        if (targetEl) {
          targetEl.style.outline = '';
          targetEl.style.outlineOffset = '';
        }
      };

      const onMove = (ev) => {
        if (!movedRef.current && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 8) return;
        if (!movedRef.current) {
          movedRef.current = true;
          prevSelect = document.body.style.userSelect;
          document.body.style.userSelect = 'none';
          window.getSelection()?.removeAllRanges();
        }
        sourceEl.style.opacity = '0.6';
        sourceEl.style.outline = '2px solid #2563eb';

        const hit = document
          .elementsFromPoint(ev.clientX, ev.clientY)
          .find((el) => el.parentElement === container && el !== sourceEl);

        if (hit !== targetEl) {
          if (targetEl) {
            targetEl.style.outline = '';
            targetEl.style.outlineOffset = '';
          }
          targetEl = hit ?? null;
          if (targetEl) {
            const idx = children.indexOf(targetEl);
            targetId = ordered[idx] ?? null;
            targetEl.style.outline = '2px dashed #10b981';
            targetEl.style.outlineOffset = '4px';
          } else {
            targetId = null;
          }
        }
      };

      const stop = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', stop);
        window.removeEventListener('pointercancel', stop);
        cleanupRef.current = null;
        clearStyles();

        if (movedRef.current && targetId && targetId !== sourceId) {
          const next = [...ordered];
          const a = next.indexOf(sourceId);
          const b = next.indexOf(targetId);
          if (a !== -1 && b !== -1) {
            [next[a], next[b]] = [next[b], next[a]];
            saveOrder(next);
          }
        }
        setTimeout(() => { movedRef.current = false; }, 0);
      };

      cleanupRef.current?.();
      cleanupRef.current = stop;
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', stop);
      window.addEventListener('pointercancel', stop);
    },
    [teacher, ordered, saveOrder],
  );

  const onClickCapture = useCallback((e) => {
    if (movedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  return {
    teacher,
    ordered,
    listRef,
    handlers: teacher ? { onPointerDown, onClickCapture } : {},
  };
}

/** Lista <ol> enrocable para páginas con JSX directo (ej. funciones-exponenciales-logaritmicas). */
export function SwappableList({ id, start, className, children }) {
  const arr = Children.toArray(children);
  const ids = arr.map((child, i) => String(child?.props?.id ?? i));
  const { listRef, ordered, handlers, teacher } = useSwappableItems({
    storageKey: `list_${id}`,
    ids,
  });
  const byId = Object.fromEntries(ids.map((k, i) => [k, arr[i]]));

  return (
    <ol
      ref={listRef}
      start={start}
      className={`${className} ${teacher ? '[&>li]:cursor-grab' : ''}`}
      {...handlers}
    >
      {ordered.map((k) => byId[k])}
    </ol>
  );
}

/** Contenedor principal Aside + Ejercicios: permite enrocar Izq ↔ Der o soltar como ventana flotante. */
export function GuideWorkspace({ id, aside, children }) {
  const [ws, saveWs, teacher] = useSavedJson(`ws_${id}`, { side: 'right', floating: false, pos: null });
  const [livePos, setLivePos] = useState(null);
  const [dropSide, setDropSide] = useState(null);

  const floating = teacher && ws.floating;
  const sideLeft = teacher && !floating && ws.side === 'left';

  const ctx = {
    teacher,
    side: ws.side,
    floating,
    pos: livePos ?? ws.pos,
    setLivePos,
    setDropSide,
    toggleSide: () => saveWs((p) => ({ ...p, floating: false, side: p.side === 'right' ? 'left' : 'right' })),
    setSide: (side) => saveWs((p) => ({ ...p, floating: false, side })),
    toggleFloating: () =>
      saveWs((p) => ({ ...p, floating: !p.floating, pos: p.pos ?? { x: 24, y: 110 } })),
    savePos: (pos) => saveWs((p) => ({ ...p, pos })),
  };

  return (
    <WorkspaceContext.Provider value={ctx}>
      <div className="relative flex flex-col items-start gap-6 lg:flex-row">
        {dropSide && (
          <div
            aria-hidden="true"
            className={`pointer-events-none fixed inset-y-4 z-50 hidden w-72 rounded-2xl border-2 border-dashed border-blue-500 bg-blue-500/10 backdrop-blur-[1px] lg:flex lg:items-center lg:justify-center ${
              dropSide === 'left' ? 'left-4' : 'right-4'
            }`}
          >
            <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow">
              Soltar para ubicar a la {dropSide === 'left' ? 'izquierda' : 'derecha'}
            </span>
          </div>
        )}

        {aside}

        <div className={`min-w-0 flex-1 space-y-16 ${sideLeft ? 'lg:order-2' : 'lg:order-1'}`}>
          {children}
        </div>
      </div>
    </WorkspaceContext.Provider>
  );
}

/** Barrita de control docente arriba del aside (solo visible en modo docente). */
export function AsideTeacherBar({ asideRef }) {
  const ws = useWorkspace();
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);
  if (!ws?.teacher) return null;

  const onDragStart = (e) => {
    if (e.target.closest('button')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = asideRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const originX = rect.left;
    const originY = rect.top;
    let moved = false;
    let latestPos = null;
    let targetSide = null;
    let prevSelect = '';

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      if (!moved) {
        moved = true;
        prevSelect = document.body.style.userSelect;
        document.body.style.userSelect = 'none';
        window.getSelection()?.removeAllRanges();
      }

      if (ws.floating) {
        const maxX = Math.max(8, window.innerWidth - rect.width - 8);
        const maxY = Math.max(8, window.innerHeight - 60);
        latestPos = {
          x: Math.round(Math.min(Math.max(8, originX + dx), maxX)),
          y: Math.round(Math.min(Math.max(8, originY + dy), maxY)),
        };
        ws.setLivePos(latestPos);
      } else {
        targetSide = ev.clientX < window.innerWidth / 2 ? 'left' : 'right';
        ws.setDropSide(targetSide);
      }
    };

    const stop = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
      cleanupRef.current = null;
      document.body.style.userSelect = prevSelect;
      ws.setDropSide(null);
      ws.setLivePos(null);
      if (moved) {
        if (ws.floating && latestPos) ws.savePos(latestPos);
        else if (!ws.floating && targetSide && targetSide !== ws.side) ws.setSide(targetSide);
      }
    };

    cleanupRef.current?.();
    cleanupRef.current = stop;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
  };

  return (
    <div
      onPointerDown={onDragStart}
      className="flex cursor-grab items-center justify-between gap-2 rounded-lg border border-amber-400/60 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-amber-200 shadow-sm select-none active:cursor-grabbing print:hidden"
    >
      <span>⠿ {ws.floating ? 'Mover ventana' : 'Enrocar panel'}</span>
      <div className="flex items-center gap-1.5">
        {!ws.floating && (
          <button
            type="button"
            onClick={ws.toggleSide}
            title="Pasar al otro lado"
            className="rounded bg-slate-800 px-2 py-0.5 text-white hover:bg-blue-600"
          >
            ⇄ {ws.side === 'right' ? 'Izq' : 'Der'}
          </button>
        )}
        <button
          type="button"
          onClick={ws.toggleFloating}
          title={ws.floating ? 'Anclar a la columna' : 'Soltar como ventana libre'}
          className="rounded bg-slate-800 px-2 py-0.5 text-white hover:bg-emerald-600"
        >
          {ws.floating ? '📌 Anclar' : '⊡ Flotar'}
        </button>
      </div>
    </div>
  );
}
