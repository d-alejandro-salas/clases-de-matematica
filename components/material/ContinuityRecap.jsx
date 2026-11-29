// components/material/ContinuityRecap.jsx
import Link from 'next/link';
import SectionHeading from './SectionHeading';

const tex = String.raw;

/** Repaso breve para la guía de continuidad (la teoría completa está en /material/limites-y-continuidad). */
export default function ContinuityRecap() {
  return (
    <section id="repaso" className="scroll-mt-8 space-y-6">
      <SectionHeading badge="Repaso" tone="slate">Antes de empezar</SectionHeading>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-0 border-l-4 border-blue-600 pl-3 text-lg font-bold tracking-normal text-slate-900">
            Las tres condiciones
          </h3>
          <p className="text-sm text-slate-700">{tex`Una función \(f\) es continua en \(x=a\) si se cumplen las tres:`}</p>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
            <li>{tex`existe \(f(a)\);`}</li>
            <li>{tex`existe \(\lim_{x\to a}f(x)\) (los límites laterales coinciden);`}</li>
            <li>{tex`\(\lim_{x\to a}f(x)=f(a)\).`}</li>
          </ol>
          <p className="text-xs text-slate-600">
            En una función por partes, cada tramo es continuo en su intervalo; solo hay que revisar los puntos donde cambia la fórmula.
          </p>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-0 border-l-4 border-rose-600 pl-3 text-lg font-bold tracking-normal text-slate-900">
            Cómo clasificar
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            <li><strong>Evitable:</strong> {tex`el límite existe pero no coincide con \(f(a)\) (o \(f(a)\) no existe). Se arregla redefiniendo \(f(a)\).`}</li>
            <li><strong>Esencial de salto:</strong> {tex`los dos laterales existen y son distintos.`}</li>
            <li><strong>Esencial infinita:</strong> {tex`algún lateral es \(\pm\infty\) (asíntota vertical).`}</li>
          </ul>
          <p className="text-xs text-slate-600">
            ¿Necesitás la teoría completa? Mirá{' '}
            <Link href="/material/limites-y-continuidad" className="font-semibold text-blue-700 underline">Límites y continuidad</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
