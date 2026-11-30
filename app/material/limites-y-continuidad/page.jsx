// app/material/limites-y-continuidad/page.jsx
import { buildMetadata } from '@/lib/seo';
import { CANONICAL, abs, whatsappUrl } from '@/lib/site';
import { LEVELS, EXERCISES, TOTAL_EXERCISES } from '@/lib/material/limites-data';
import JsonLd from '@/components/JsonLd';
import { ProgressProvider } from '@/components/material/ProgressProvider';
import MathJaxTypeset from '@/components/material/MathJaxTypeset';
import MaterialHeader from '@/components/material/MaterialHeader';
import MaterialFooter from '@/components/material/MaterialFooter';
import LimitesTheory from '@/components/material/LimitesTheory';
import LevelGroup from '@/components/material/LevelGroup';
import LevelTitle from '@/components/material/LevelTitle';
import DataExerciseCard from '@/components/material/DataExerciseCard';

const TITLE = 'Límites y continuidad: teoría y ejercicios con respuestas';
const DESCRIPTION =
  `Límites laterales, indeterminación 0/0, límites infinitos, asíntotas y continuidad: teoría y ${TOTAL_EXERCISES} ejercicios con respuestas, gráficos y resolución paso a paso.`;
const PATH = CANONICAL.limites;

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, type: 'article' });

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Clases de Matemática en Palermo', item: abs('/') },
    { '@type': 'ListItem', position: 2, name: 'Material: límites y continuidad', item: abs(PATH) },
  ],
};

const learningResource = {
  '@context': 'https://schema.org',
  '@type': 'LearningResource',
  name: TITLE,
  description: DESCRIPTION,
  inLanguage: 'es-AR',
  educationalLevel: 'Secundaria (5.º año) y CBC',
  teaches: 'Límites, asíntotas y continuidad de funciones',
  isAccessibleForFree: true,
  url: abs(PATH),
};

const NAV = [
  { href: '#teoria', label: 'Teoría' },
  ...LEVELS.map((l) => ({ href: `#${l.id}`, label: 'Ejercicios' })),
];

export default function LimitesPage() {
  return (
    <ProgressProvider total={TOTAL_EXERCISES} prefix="math_lim_exercise_">
      <JsonLd data={breadcrumb} />
      <JsonLd data={learningResource} />
      <MathJaxTypeset />

      <div className="relative min-h-screen bg-academic-50 leading-relaxed text-slate-800">
        <MaterialHeader
          sticky={true}
          eyebrow="Análisis Matemático • 5.º año"
          title="Límites y continuidad: teoría y ejercicios"
          nav={NAV}
        />

        <main className="mx-auto max-w-7xl space-y-16 px-6 py-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-sm text-slate-600">
              Repasá la teoría y resolvé los ejercicios en tu carpeta. Las respuestas están ocultas: abrí «Ver respuesta y resolución» para autocorregirte. El progreso se guarda en tu navegador.
            </p>
            </div>
          <LimitesTheory />

          {LEVELS.map((l) => (
            <LevelGroup
              key={l.id}
              id={l.id}
              exercises={l.exercises}
              heading={<LevelTitle badge={l.badge} tone={l.tone}>{l.title}</LevelTitle>}
            >
              {l.exercises.map((n) => <DataExerciseCard key={n} n={n} ex={EXERCISES[n]} />)}
            </LevelGroup>
          ))}
        </main>

        <MaterialFooter whatsappHref={whatsappUrl('Hola! Vi el material de límites y continuidad y quisiera consultar por clases.')} />
      </div>
    </ProgressProvider>
  );
}
