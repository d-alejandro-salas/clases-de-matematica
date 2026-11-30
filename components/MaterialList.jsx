// components/MaterialList.jsx
import Link from 'next/link';
import Section from './Section';
import { MATERIAL } from '@/lib/data';
import { asset } from '@/lib/site';
import { TOTAL_EXERCISES as TOTAL_POLY } from '@/lib/material/polinomicas-data';
import { TOTAL_EXERCISES as TOTAL_TRIG } from '@/lib/material/trigonometria-data';
import { TOTAL_EXERCISES as TOTAL_LIM } from '@/lib/material/limites-data';
import { TOTAL_EXERCISES as TOTAL_CONT } from '@/lib/material/continuidad-data';

const TOTALS = {
  '/material/funciones-polinomicas': TOTAL_POLY,
  '/material/trigonometria': TOTAL_TRIG,
  '/material/limites-y-continuidad': TOTAL_LIM,
  '/material/continuidad-funciones-por-partes': TOTAL_CONT,
  '/material/funciones-exponenciales-logaritmicas': 26,
};

export default function MaterialList() {
  if (!MATERIAL.length) return null;

  return (
    <Section
      id="material"
      kicker="Recursos"
      title="Material didáctico propio"
      lead="Guías y ejercicios actualizados que uso en mis clases. Descargalos gratis."
    >
      <div className="grid-c3">
        {MATERIAL.map((m) => {
          const titulo = m.titulo.replace('{total}', TOTALS[m.url] ?? '');
          return (
            <article key={m.url} className="card flex flex-col h-full">
              <span className="kicker">{m.nivel}</span>
              <h3>{titulo}</h3>
              <p>{m.descripcion}</p>
              {m.descargable ? (
                <a className="btn btn-wa mt-4" href={asset(m.url)} download>Descargar {m.tipo}</a>
              ) : (
                <Link className="btn btn-wa mt-auto self-center" href={m.url}>
                  Ver {m.tipo}
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}