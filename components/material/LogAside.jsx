// components/material/LogAside.jsx
'use client';

import { useEffect, useRef } from 'react';
import ExpandableCard from './ExpandableCard';
import { AsideTeacherBar, useSwappableItems, useWorkspace } from './TeacherMode';

const chip = 'inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold';

const B = ({ children }) => <span className="font-bold text-indigo-600">{children}</span>;
const C = ({ children }) => <span className="font-bold text-emerald-600">{children}</span>;
const A = ({ children }) => <span className="font-bold text-rose-600">{children}</span>;

const Log = ({ base = 'b', arg }) => (
  <span>
    log<sub className="text-[0.78em] font-bold text-indigo-600">{base}</sub>(<A>{arg}</A>)
  </span>
);

export default function LogAside() {
  const asideRef = useRef(null);
  const fitRef = useRef(null);
  const ws = useWorkspace();
  const { ordered, listRef, handlers, teacher } = useSwappableItems({
    storageKey: 'aside_log',
    ids: ['definicion', 'propiedades'],
  });

  useEffect(() => {
    const fit = () => {
      const el = fitRef.current;
      if (!el) return;
      el.style.zoom = 1;
      if (ws?.floating || window.innerWidth < 1024) return;
      const avail = window.innerHeight - 210;
      const natural = el.getBoundingClientRect().height;
      el.style.zoom = natural > avail ? Math.max(0.65, avail / natural) : 1;
    };
    fit();
    const t = setTimeout(fit, 500);
    window.addEventListener('resize', fit);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', fit);
    };
  }, [ws?.floating]);

  const cards = {
    definicion: (
      <div key="definicion">
        <ExpandableCard label="definición de logaritmo">
          <h3 className="mb-0 border-l-4 border-indigo-600 pl-3 text-lg font-bold tracking-normal text-slate-900">
            Definición de logaritmo
          </h3>
          <p className="flex flex-wrap gap-1.5 text-xs leading-relaxed text-slate-700">
            <span className={`${chip} border-indigo-200 bg-indigo-50 text-indigo-600`}>Base (b)</span>
            <span className={`${chip} border-emerald-200 bg-emerald-50 text-emerald-600`}>Exponente / Res. log (c)</span>
            <span className={`${chip} border-rose-200 bg-rose-50 text-rose-600`}>Paréntesis / Res. potencia (a)</span>
          </p>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-center font-mono text-base text-slate-800">
            <Log base="b" arg="a" /> = <C>c</C>
            <span className="mx-2 text-slate-400">⇔</span>
            <B>b</B><sup className="text-[0.78em] font-bold text-emerald-600">c</sup> = <A>a</A>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center font-mono text-xs text-slate-700">
            <span className="mr-1.5 font-sans text-[11px] font-semibold text-slate-500">Ejemplo:</span>
            <Log base="2" arg="8" /> = <C>3</C>
            <span className="mx-1.5 text-slate-400">⇔</span>
            <B>2</B><sup className="text-[0.78em] font-bold text-emerald-600">3</sup> = <A>8</A>
          </div>
          <p className="text-[11px] text-slate-600">
            Condiciones: <A>a</A> &gt; 0, <B>b</B> &gt; 0 y <B>b</B> ≠ 1.
          </p>
        </ExpandableCard>
      </div>
    ),
    propiedades: (
      <div key="propiedades">
        <ExpandableCard label="propiedades de los logaritmos">
          <h3 className="mb-0 border-l-4 border-blue-600 pl-3 text-lg font-bold tracking-normal text-slate-900">
            Propiedades de los logaritmos
          </h3>
          <ol className="space-y-2 font-mono text-xs text-slate-800">
            <li className="rounded bg-slate-50 px-2.5 py-1.5">
              1. <Log base="b" arg="b" /> = <C>1</C> <span className="mx-1 text-slate-400">·</span> <Log base="b" arg="1" /> = <C>0</C>
            </li>
            <li className="rounded bg-slate-50 px-2.5 py-1.5">
              2. <Log base="b" arg="u · v" /> = <Log base="b" arg="u" /> + <Log base="b" arg="v" />
            </li>
            <li className="rounded bg-slate-50 px-2.5 py-1.5">
              3. <Log base="b" arg="u / v" /> = <Log base="b" arg="u" /> − <Log base="b" arg="v" />
            </li>
            <li className="rounded bg-slate-50 px-2.5 py-1.5">
              4. log<sub className="text-[0.78em] font-bold text-indigo-600">b</sub>(<A>u</A><sup className="text-[0.78em] font-bold text-emerald-600">n</sup>) = <C>n</C> · <Log base="b" arg="u" />
            </li>
            <li className="rounded bg-slate-50 px-2.5 py-1.5">
              5. <Log base="b" arg="a" /> = log(<A>a</A>) / log(<B>b</B>) = ln(<A>a</A>) / ln(<B>b</B>)
            </li>
          </ol>
          <p className="rounded border border-amber-200 bg-amber-50 p-2 text-[11px] text-amber-900">
            <strong>Asíntota Vertical:</strong> donde el <A>paréntesis</A> se hace 0 (<A>argumento</A> &gt; 0 da el dominio).
          </p>
        </ExpandableCard>
      </div>
    ),
  };

  const floating = !!ws?.floating;
  const orderCls = ws?.side === 'left' ? 'lg:order-1' : 'lg:order-2';
  const asideCls = floating
    ? "fixed z-[45] w-[22rem] max-h-[calc(100vh-2rem)] overflow-y-auto rounded-xl bg-slate-50/95 p-2 shadow-2xl backdrop-blur xl:w-[24rem] print:static print:max-h-none print:overflow-visible"
    : `z-30 w-full shrink-0 lg:sticky lg:top-36 ${orderCls} lg:max-h-[calc(100vh-13rem)] lg:w-[22rem] lg:self-start lg:overflow-y-auto xl:top-28 xl:w-[24rem] print:static print:max-h-none print:overflow-visible`;

  return (
    <aside
      ref={asideRef}
      aria-label="Definición y propiedades de logaritmos"
      style={floating ? { left: ws.pos?.x ?? 24, top: ws.pos?.y ?? 110 } : undefined}
      className={asideCls}
    >
      <div ref={fitRef} className="space-y-4">
        <AsideTeacherBar asideRef={asideRef} />
        <div
          ref={listRef}
          className={`space-y-4 ${teacher ? '[&>*]:cursor-grab' : ''}`}
          {...handlers}
        >
          {ordered.map((id) => cards[id])}
        </div>
      </div>
    </aside>
  );
}
