// app/material/continuidad-funciones-por-partes/page.jsx
import { buildMetadata } from '@/lib/seo';
import { CANONICAL, abs, whatsappUrl } from '@/lib/site';
import { LEVELS, EXERCISES, TOTAL_EXERCISES } from '@/lib/material/continuidad-data';
import JsonLd from '@/components/JsonLd';
import { ProgressProvider } from '@/components/material/ProgressProvider';
import MathJaxTypeset from '@/components/material/MathJaxTypeset';
import MaterialHeader from '@/components/material/MaterialHeader';
import MaterialFooter from '@/components/material/MaterialFooter';
import ContinuityRecap from '@/components/material/ContinuityRecap';
import LevelGroup from '@/components/material/LevelGroup';
import LevelTitle from '@/components/material/LevelTitle';
import DataExerciseCard from '@/components/material/DataExerciseCard';

const TITLE = 'Continuidad de funciones por partes: ejercicios resueltos';
const DESCRIPTION =
  `${TOTAL_EXERCISES} ejercicios resueltos de continuidad de funciones por partes: clasificación de discontinuidades (evitable, de salto, esencial), gráficos y cálculo de parámetros a y b.`;
const PATH = CANONICAL.continuidad;

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, type: 'article' });

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Clases de Matemática en Palermo', item: abs('/') },
    { '@type': 'ListItem', position: 2, name: 'Material: continuidad de funciones por partes', item: abs(PATH) },
  ],
};

const learningResource = {
  '@context': 'https://schema.org',
  '@type': 'LearningResource',
  name: TITLE,
  description: DESCRIPTION,
  inLanguage: 'es-AR',
  educationalLevel: 'Secundaria (5.º año) y CBC',
  teaches: 'Continuidad, clasificación de discontinuidades y funciones definidas por partes',
  isAccessibleForFree: true,
  url: abs(PATH),
};

const NAV = [
  { href: '#repaso', label: 'Repaso' },
  ...LEVELS.map((l) => ({ href: `#${l.id}`, label: l.badge })),
];

export default function ContinuidadPage() {
  return (
    <ProgressProvider total={TOTAL_EXERCISES} prefix="math_cont_exercise_">
      <JsonLd data={breadcrumb} />
      <JsonLd data={learningResource} />
      <MathJaxTypeset />

      <div className="relative min-h-screen bg-academic-50 leading-relaxed text-slate-800">
        <MaterialHeader
          sticky={true}
          eyebrow="Análisis Matemático • Continuidad"
          title="Continuidad de funciones por partes: ejercicios resueltos"
          nav={NAV}
        />

        <main className="mx-auto max-w-7xl space-y-16 px-6 py-10">
          <p className="max-w-3xl text-sm text-slate-600">
            Resolvé cada función en tu carpeta y después abrí «Ver respuesta y resolución» para compararla con el análisis y el gráfico. El progreso se guarda en tu navegador.
          </p>

          <ContinuityRecap />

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

        <MaterialFooter whatsappHref={whatsappUrl('Hola! Vi el material de continuidad de funciones y quisiera consultar por clases.')} />
      </div>
    </ProgressProvider>
  );
}
