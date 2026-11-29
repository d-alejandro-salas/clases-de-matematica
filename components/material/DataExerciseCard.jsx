// components/material/DataExerciseCard.jsx
import { CardShell, ExerciseCheck } from './CardShell';
import { LazyDetails } from './CardOpened';
import ExerciseChart from './ExerciseChart';

const TONES = {
  blue:    { num: 'bg-blue-600',    tag: 'bg-blue-50 text-blue-700',       sum: 'text-blue-700' },
  indigo:  { num: 'bg-indigo-600',  tag: 'bg-indigo-50 text-indigo-700',   sum: 'text-indigo-700' },
  emerald: { num: 'bg-emerald-600', tag: 'bg-emerald-50 text-emerald-700', sum: 'text-emerald-700' },
  amber:   { num: 'bg-amber-600',   tag: 'bg-amber-50 text-amber-700',     sum: 'text-amber-700' },
  rose:    { num: 'bg-rose-600',    tag: 'bg-rose-50 text-rose-700',       sum: 'text-rose-700' },
};

const html = (__html) => ({ __html });
const h4 = 'mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500';

/**
 * Tarjeta genérica de ejercicio (Server Component): recibe el ejercicio por props.
 *  ex = { tone, tag, title, body, bodyChart?, answer, charts?: [id], steps }
 *  - bodyChart: gráfico que forma parte del ENUNCIADO (siempre visible).
 *  - charts: gráficos de la RESOLUCIÓN (se dibujan al abrir el <details>).
 */
export default function DataExerciseCard({ n, ex }) {
  const t = TONES[ex.tone];

  return (
    <CardShell id={`ex${n}`}>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded px-2 py-0.5 font-mono text-xs font-bold text-white ${t.num}`}>#{n}</span>
          <span className={`rounded px-2 py-0.5 text-xs font-bold ${t.tag}`}>{ex.tag}</span>
        </div>
        <ExerciseCheck id={`ex${n}`} />
      </div>

      <h3
        className="mb-2 max-w-full overflow-x-auto pb-1 text-base font-bold tracking-normal text-slate-900 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        dangerouslySetInnerHTML={html(ex.title)}
      />
      <div className="space-y-2 text-sm text-slate-700" dangerouslySetInnerHTML={html(ex.body)} />
      {ex.bodyChart && <ExerciseChart id={ex.bodyChart} />}

      <div className="mt-auto pt-5">
        <LazyDetails
          id={`det_ex${n}`}
          className="group overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-xs"
          summaryClassName={`flex min-h-[3.25rem] cursor-pointer list-none items-center gap-2 px-4 py-4 text-sm font-bold transition select-none hover:bg-slate-100 before:mr-1.5 before:inline-block before:transition-transform before:content-['▸'] group-open:before:rotate-90 [&::-webkit-details-marker]:hidden ${t.sum}`}
          summary="Ver respuesta y resolución"
        >
          <div className="space-y-5 border-t border-slate-200 px-5 pt-4 pb-6">
            <div
              className="max-w-full overflow-x-auto rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-[13.5px] text-emerald-900 shadow-sm"
              dangerouslySetInnerHTML={html(ex.answer)}
            />

            {ex.charts?.map((id) => (
              <div key={id}>
                <h4 className={h4}>Gráfico</h4>
                <ExerciseChart id={id} />
              </div>
            ))}

            <div>
              <h4 className={`${h4} mb-3`}>Procedimiento paso a paso</h4>
              <ol
                className="list-decimal space-y-2.5 pl-5 text-[13px] leading-relaxed text-slate-700"
                dangerouslySetInnerHTML={html(ex.steps)}
              />
            </div>
          </div>
        </LazyDetails>
      </div>
    </CardShell>
  );
}
