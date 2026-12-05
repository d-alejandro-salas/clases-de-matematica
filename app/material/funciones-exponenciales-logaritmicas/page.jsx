// app/material/funciones-exponenciales-logaritmicas/page.jsx
import { buildMetadata } from '@/lib/seo';
import { CANONICAL, abs, whatsappUrl } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import { ProgressProvider } from '@/components/material/ProgressProvider';
import MathJaxTypeset from '@/components/material/MathJaxTypeset';
import ConsignaAside from '@/components/material/ConsignaAside';
import MaterialHeader from '@/components/material/MaterialHeader';
import MaterialFooter from '@/components/material/MaterialFooter';
import SectionHeading from '@/components/material/SectionHeading';
import TheorySection from '@/components/material/TheorySection';
import ExerciseCard from '@/components/material/ExerciseCard';
import ExerciseChart from '@/components/material/ExerciseChart';
import LogAside from '@/components/material/LogAside';
import { GuideWorkspace, SwappableList } from '@/components/material/TeacherMode';
import { Row, SignSets, InverseAnalysis } from '@/components/material/Analysis';

const tex = String.raw;

const TITLE = 'Funciones exponenciales y logarítmicas: ejercicios resueltos';
const TOTAL_EXERCISES = 28;
const DESCRIPTION =
  `${TOTAL_EXERCISES} ejercicios resueltos paso a paso de funciones exponenciales, logarítmicas e inversas: dominio, imagen, asíntotas, signos y gráficos.`;
const PATH = CANONICAL.funciones; // canonical actual (.html): no se pierde lo ya indexado

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, type: 'article' });

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Clases de Matemática en Palermo', item: abs('/') },
    { '@type': 'ListItem', position: 2, name: 'Material: funciones exponenciales y logarítmicas', item: abs(PATH) },
  ],
};

const learningResource = {
  '@context': 'https://schema.org',
  '@type': 'LearningResource',
  name: TITLE,
  description: DESCRIPTION,
  inLanguage: 'es-AR',
  educationalLevel: 'CBC y universidad',
  teaches: 'Funciones exponenciales, logarítmicas e inversas',
  isAccessibleForFree: true,
  url: abs(PATH),
};

const NAV = [
  { href: '#teoria', label: 'Teoría' },
  { href: '#exponenciales', label: 'Exponenciales' },
  { href: '#logaritmicas', label: 'Logarítmicas' },
  { href: '#inversas', label: 'Inversas' },
  { href: '#propuestos', label: 'Extra' },
];

const CONSIGNA_EXP = tex`Hallar: \(\text{Dom}, \text{Im}, \text{AH}, f(0), C^0, C^+, C^-, C\uparrow, C\downarrow\) y gráfica.`;
const CONSIGNA_LOG = tex`Hallar: \(\text{Dom}, \text{Im}, \text{AV}, f(0), C^0, C^+, C^-, C\uparrow, C\downarrow\) y gráfica.`;
const GRID = 'm-0 grid list-none gap-6 p-0 md:grid-cols-2';

export default function FuncionesExpLogPage() {
  return (
    <ProgressProvider total={TOTAL_EXERCISES}>
      <JsonLd data={breadcrumb} />
      <JsonLd data={learningResource} />
      <MathJaxTypeset />

      <div className="relative min-h-screen bg-academic-50 leading-relaxed text-slate-800">
        <ConsignaAside />
        <MaterialHeader eyebrow="Análisis Matemático • Unidad III" title="Funciones exponenciales, logarítmicas e inversas: ejercicios resueltos" nav={NAV} />

        <main className="mx-auto max-w-7xl px-6 py-10">
       <GuideWorkspace id="exp" aside={<LogAside />}>
            <TheorySection />

          {/* ───────── SECCIÓN I · EXPONENCIALES (#1 a #14) ───────── */}
          <section id="exponenciales" className="space-y-6">
            <SectionHeading badge="Sección I" tone="blue">Funciones Exponenciales (Páginas 1 a 8)</SectionHeading>
            <SwappableList id="exp_1" className={GRID}>
              <ExerciseCard
                id="ex1" n={1} tone="blue" tag="Pág. 1"
                title={tex`\( f(x) = 2^x \)`}
                consigna={CONSIGNA_EXP}
                description="Función exponencial elemental con asíntota en el eje de abscisas."
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((0, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = 0\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = 2^0 = 1\)`}</Row>
                <Row label="Intersección con X">{tex`\(2^x = 0 \implies\) No tiene solución (\(\emptyset\))`}</Row>
                <SignSets items={[tex`\(C^0 = \emptyset\)`, tex`\(C^+ = \mathbb{R}\)`, tex`\(C^- = \emptyset\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp1" />
              </ExerciseCard>

              <ExerciseCard
                id="ex2" n={2} tone="blue" tag="Pág. 2 (Izq)"
                title={tex`\( f(x) = 2^x - 8 \)`}
                consigna={CONSIGNA_EXP}
                description="Traslación vertical hacia abajo de 8 unidades."
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-8, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -8\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = 2^0 - 8 = -7\)`}</Row>
                <Row label={tex`Cero (\(f(x)=0\))`}>{tex`\(2^x = 8 \implies 2^x = 2^3 \implies x = 3\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{3\}\)`, tex`\(C^+ = (3, +\infty)\)`, tex`\(C^- = (-\infty, 3)\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp2" />
              </ExerciseCard>

              <ExerciseCard
                id="ex3" n={3} tone="blue" tag="Pág. 2 (Der)"
                title={tex`\( f(x) = 2^x + 1 \)`}
                consigna={CONSIGNA_EXP}
                description="Curva enteramente positiva por encima de su asíntota horizontal."
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((1, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = 1\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = 2^0 + 1 = 2\)`}</Row>
                <Row label="Cero">{tex`\(2^x = -1 \implies\) Imposible en \(\mathbb{R}\)`}</Row>
                <SignSets items={[tex`\(C^0 = \emptyset\)`, tex`\(C^+ = \mathbb{R}\)`, tex`\(C^- = \emptyset\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp3" />
              </ExerciseCard>

              <ExerciseCard
                id="ex4" n={4} tone="blue" tag="Pág. 3 (Izq)"
                title={tex`\( f(x) = 3^x - 9 \)`}
                consigna={CONSIGNA_EXP}
                description="Exponencial en base 3 con raíz entera resuelta por igualación de bases."
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-9, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -9\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = 3^0 - 9 = -8\)`}</Row>
                <Row label="Cero">{tex`\(3^x = 9 \implies 3^x = 3^2 \implies x = 2\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{2\}\)`, tex`\(C^+ = (2, +\infty)\)`, tex`\(C^- = (-\infty, 2)\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp4" />
              </ExerciseCard>

              <ExerciseCard
                id="ex5" n={5} tone="blue" tag="Pág. 3 (Inf)"
                title={tex`\( f(x) = 4^x - 1 \)`}
                consigna={CONSIGNA_EXP}
                description={tex`Interseca a los dos ejes coordenados exactamente en el punto \((0,0)\).`}
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-1, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -1\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = 4^0 - 1 = 0\)`}</Row>
                <Row label="Cero">{tex`\(4^x = 1 \implies x = 0\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{0\}\)`, tex`\(C^+ = (0, +\infty)\)`, tex`\(C^- = (-\infty, 0)\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp5" />
              </ExerciseCard>

              <ExerciseCard
                id="ex6" n={6} tone="blue" tag="Pág. 3 (Der)"
                title={tex`\( f(x) = 3^{x-1} - 9 \)`}
                consigna={CONSIGNA_EXP}
                description="Desplazamiento horizontal unitario a la derecha y 9 unidades hacia abajo."
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-9, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -9\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = 3^{-1} - 9 = \frac{1}{3} - 9 = -\frac{26}{3} \approx -8{,}67\)`}</Row>
                <Row label="Cero">{tex`\(3^{x-1} = 9 \implies 3^{x-1} = 3^2 \implies x-1=2 \implies x = 3\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{3\}\)`, tex`\(C^+ = (3, +\infty)\)`, tex`\(C^- = (-\infty, 3)\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp6" />
              </ExerciseCard>

              <ExerciseCard
                id="ex7" n={7} tone="blue" tag="Pág. 4"
                title={tex`\( f(x) = 2^{x+5} - 8 \)`}
                consigna={CONSIGNA_EXP}
                description="Desplazamiento horizontal de 5 unidades a la izquierda."
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-8, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -8\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = 2^5 - 8 = 32 - 8 = 24\)`}</Row>
                <Row label="Cero">{tex`\(2^{x+5} = 8 \implies x+5 = 3 \implies x = -2\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{-2\}\)`, tex`\(C^+ = (-2, +\infty)\)`, tex`\(C^- = (-\infty, -2)\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp7" />
              </ExerciseCard>

              <ExerciseCard
                id="ex8" n={8} tone="blue" tag="Pág. 5 (Izq)"
                title={tex`\( f(x) = -3^{x+2} + 5 \)`}
                consigna={CONSIGNA_EXP}
                description="Inversión vertical con uso de logaritmos para despejar la raíz."
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-\infty, 5)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = 5\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = -3^2 + 5 = -9 + 5 = -4\)`}</Row>
                <Row label="Cero">{tex`\(3^{x+2} = 5 \implies x = \frac{\log 5}{\log 3} - 2 \approx -0{,}53\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{-0{,}53\}\)`, tex`\(C^+ = (-\infty; -0{,}53)\)`, tex`\(C^- = (-0{,}53; +\infty)\)`, tex`\(C\downarrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp8" />
              </ExerciseCard>

              <ExerciseCard
                id="ex9" n={9} tone="blue" tag="Pág. 5 (Der)"
                title={tex`\( f(x) = -2^{x-1} + 3 \)`}
                consigna={CONSIGNA_EXP}
                description={tex`Reflejo en el eje X con cota superior dada por la asíntota \(y=3\).`}
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-\infty, 3)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = 3\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = -2^{-1} + 3 = -0{,}5 + 3 = 2{,}5\)`}</Row>
                <Row label="Cero">{tex`\(2^{x-1} = 3 \implies x = \frac{\log 3}{\log 2} + 1 \approx 2{,}58\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{2{,}58\}\)`, tex`\(C^+ = (-\infty; 2{,}58)\)`, tex`\(C^- = (2{,}58; +\infty)\)`, tex`\(C\downarrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp9" />
              </ExerciseCard>

              <ExerciseCard
                id="ex10" n={10} tone="blue" tag="Pág. 6 (Izq)"
                title={tex`\( f(x) = -4^{x+1} - 3 \)`}
                consigna={CONSIGNA_EXP}
                description={tex`Curva confinada por debajo de \(y = -3\), estrictamente decreciente.`}
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-\infty, -3)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -3\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = -4^1 - 3 = -7\)`}</Row>
                <Row label="Cero">{tex`\(-4^{x+1} = 3 \implies 4^{x+1} = -3 \implies\) Imposible en \(\mathbb{R}\)`}</Row>
                <SignSets items={[tex`\(C^0 = \emptyset\)`, tex`\(C^+ = \emptyset\)`, tex`\(C^- = \mathbb{R}\)`, tex`\(C\downarrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp10" />
              </ExerciseCard>

              <ExerciseCard
                id="ex11" n={11} tone="blue" tag="Pág. 7 (Izq)"
                title={tex`\( f(x) = \left(\frac{1}{2}\right)^{x-3} - 1 \)`}
                consigna={CONSIGNA_EXP}
                description={tex`Base \(0 < b < 1\), con comportamiento decreciente regular.`}
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-1, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -1\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = (1/2)^{-3} - 1 = 8 - 1 = 7\)`}</Row>
                <Row label="Cero">{tex`\((1/2)^{x-3} = 1 \implies x-3 = 0 \implies x = 3\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{3\}\)`, tex`\(C^+ = (-\infty, 3)\)`, tex`\(C^- = (3, +\infty)\)`, tex`\(C\downarrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp11" />
              </ExerciseCard>

              <ExerciseCard
                id="ex12" n={12} tone="blue" tag="Pág. 7 (Der)"
                title={tex`\( f(x) = \left(\frac{1}{2}\right)^{x+5} + 2 \)`}
                consigna={CONSIGNA_EXP}
                description={tex`Curva decreciente con asíntota en \(y = 2\), sin ceros reales.`}
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((2, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = 2\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = (1/2)^5 + 2 = \frac{1}{32} + 2 = 2{,}03125\)`}</Row>
                <Row label="Cero">{tex`\((1/2)^{x+5} = -2 \implies\) Imposible en \(\mathbb{R}\)`}</Row>
                <SignSets items={[tex`\(C^0 = \emptyset\)`, tex`\(C^+ = \mathbb{R}\)`, tex`\(C^- = \emptyset\)`, tex`\(C\downarrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp12" />
              </ExerciseCard>

              <ExerciseCard
                id="ex13" n={13} tone="blue" tag="Pág. 8 (Izq)"
                title={tex`\( f(x) = -\left(\frac{1}{3}\right)^x - 4 \)`}
                consigna={CONSIGNA_EXP}
                description="Concurrencia de base fraccionaria y signo negativo: resulta creciente."
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-\infty, -4)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -4\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = -1 - 4 = -5\)`}</Row>
                <Row label="Cero">{tex`\(-\left(\frac{1}{3}\right)^x = 4 \implies\) Imposible en \(\mathbb{R}\)`}</Row>
                <SignSets items={[tex`\(C^0 = \emptyset\)`, tex`\(C^+ = \emptyset\)`, tex`\(C^- = \mathbb{R}\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp13" />
              </ExerciseCard>

              <ExerciseCard
                id="ex14" n={14} tone="blue" tag="Pág. 8 (Der)"
                title={tex`\( f(x) = \left(\frac{3}{2}\right)^x - 2 \)`}
                consigna={CONSIGNA_EXP}
                description={tex`Al ser \(b = 1{,}5 > 1\), la curva exponencial es creciente.`}
              >
                <Row label="Dominio">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Imagen">{tex`\((-2, +\infty)\)`}</Row>
                <Row label="Asíntota Horizontal">{tex`\(y = -2\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = 1 - 2 = -1\)`}</Row>
                <Row label="Cero">{tex`\((1{,}5)^x = 2 \implies x = \frac{\log 2}{\log 1{,}5} \approx 1{,}71\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{1{,}71\}\)`, tex`\(C^+ = (1{,}71; +\infty)\)`, tex`\(C^- = (-\infty; 1{,}71)\)`, tex`\(C\uparrow = \mathbb{R}\)`]} />
                <ExerciseChart id="exp14" />
              </ExerciseCard>
            </SwappableList>
          </section>

          {/* ───────── SECCIÓN II · LOGARÍTMICAS (#15 a #22) ───────── */}
          <section id="logaritmicas" className="space-y-6">
            <SectionHeading badge="Sección II" tone="indigo">Funciones Logarítmicas (Páginas 9 a 13)</SectionHeading>
            <SwappableList id="exp_2" start={15} className={GRID}>
              <ExerciseCard
                id="ex15" n={15} tone="indigo" tag="Pág. 9/10"
                title={tex`\( f(x) = \log_2(x) \)`}
                consigna={CONSIGNA_LOG}
                description="Función logarítmica canónica con asíntota vertical en el eje Y."
              >
                <Row label="Dominio">{tex`\(x > 0 \implies (0, +\infty)\)`}</Row>
                <Row label="Imagen">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Asíntota Vertical">{tex`\(x = 0\)`}</Row>
                <Row label="Ordenada al origen">{tex`No existe (\(0 \notin \text{Dom}\))`}</Row>
                <Row label="Cero">{tex`\(\log_2 x = 0 \implies x = 2^0 = 1\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{1\}\)`, tex`\(C^+ = (1, +\infty)\)`, tex`\(C^- = (0, 1)\)`, tex`\(C\uparrow = (0, +\infty)\)`]} />
                <ExerciseChart id="log1" />
              </ExerciseCard>

              <ExerciseCard
                id="ex16" n={16} tone="indigo" tag="Pág. 10"
                title={tex`\( f(x) = \log_2(x-5) + 3 \)`}
                consigna={CONSIGNA_LOG}
                description={tex`Desplazamiento horizontal a \(x=5\) y traslación vertical de 3 unidades.`}
              >
                <Row label="Dominio">{tex`\(x - 5 > 0 \implies (5, +\infty)\)`}</Row>
                <Row label="Imagen">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Asíntota Vertical">{tex`\(x = 5\)`}</Row>
                <Row label="Ordenada al origen">{tex`No existe (\(0 \notin \text{Dom}\))`}</Row>
                <Row label="Cero">{tex`\(\log_2(x-5) = -3 \implies x - 5 = 2^{-3} \implies x = \frac{41}{8} = 5{,}125\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{5{,}125\}\)`, tex`\(C^+ = (5{,}125; +\infty)\)`, tex`\(C^- = (5; 5{,}125)\)`, tex`\(C\uparrow = (5, +\infty)\)`]} />
                <ExerciseChart id="log2" />
              </ExerciseCard>

              <ExerciseCard
                id="ex17" n={17} tone="indigo" tag="Pág. 11 (Izq)"
                title={tex`\( f(x) = \log_3(x+2) \)`}
                consigna={CONSIGNA_LOG}
                description="Con corte en ambos ejes y traslación horizontal a la izquierda."
              >
                <Row label="Dominio">{tex`\(x + 2 > 0 \implies (-2, +\infty)\)`}</Row>
                <Row label="Imagen">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Asíntota Vertical">{tex`\(x = -2\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = \log_3(2) \approx 0{,}63\)`}</Row>
                <Row label="Cero">{tex`\(x + 2 = 3^0 = 1 \implies x = -1\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{-1\}\)`, tex`\(C^+ = (-1, +\infty)\)`, tex`\(C^- = (-2, -1)\)`, tex`\(C\uparrow = (-2, +\infty)\)`]} />
                <ExerciseChart id="log3" />
              </ExerciseCard>

              <ExerciseCard
                id="ex18" n={18} tone="indigo" tag="Pág. 11 (Der)"
                title={tex`\( f(x) = \log_{1/3}(x+2) \)`}
                consigna={CONSIGNA_LOG}
                description="Base fraccionaria que convierte la curva en estrictamente decreciente."
              >
                <Row label="Dominio">{tex`\(x > -2 \implies (-2, +\infty)\)`}</Row>
                <Row label="Imagen">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Asíntota Vertical">{tex`\(x = -2\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = \log_{1/3}(2) \approx -0{,}63\)`}</Row>
                <Row label="Cero">{tex`\(x + 2 = (1/3)^0 = 1 \implies x = -1\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{-1\}\)`, tex`\(C^+ = (-2, -1)\)`, tex`\(C^- = (-1, +\infty)\)`, tex`\(C\downarrow = (-2, +\infty)\)`]} />
                <ExerciseChart id="log4" />
              </ExerciseCard>

              <ExerciseCard
                id="ex19" n={19} tone="indigo" tag="Pág. 12 (Izq)"
                title={tex`\( f(x) = \log_2(5-x) \)`}
                consigna={CONSIGNA_LOG}
                description={tex`El signo negativo en \(x\) orienta el dominio hacia \(-\infty\).`}
              >
                <Row label="Dominio">{tex`\(5 - x > 0 \implies x < 5 \implies (-\infty, 5)\)`}</Row>
                <Row label="Imagen">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Asíntota Vertical">{tex`\(x = 5\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = \log_2(5) \approx 2{,}32\)`}</Row>
                <Row label="Cero">{tex`\(5 - x = 2^0 = 1 \implies x = 4\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{4\}\)`, tex`\(C^+ = (-\infty, 4)\)`, tex`\(C^- = (4, 5)\)`, tex`\(C\downarrow = (-\infty, 5)\)`]} />
                <ExerciseChart id="log5" />
              </ExerciseCard>

              <ExerciseCard
                id="ex20" n={20} tone="indigo" tag="Pág. 12 (Der)"
                title={tex`\( f(x) = \log_{1/2}(3-x) \)`}
                consigna={CONSIGNA_LOG}
                description="Base fraccionaria con argumento negativo: resulta creciente."
              >
                <Row label="Dominio">{tex`\(3 - x > 0 \implies x < 3 \implies (-\infty, 3)\)`}</Row>
                <Row label="Imagen">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Asíntota Vertical">{tex`\(x = 3\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = \log_{1/2}(3) \approx -1{,}58\)`}</Row>
                <Row label="Cero">{tex`\(3 - x = (1/2)^0 = 1 \implies x = 2\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{2\}\)`, tex`\(C^+ = (2, 3)\)`, tex`\(C^- = (-\infty, 2)\)`, tex`\(C\uparrow = (-\infty, 3)\)`]} />
                <ExerciseChart id="log6" />
              </ExerciseCard>

              <ExerciseCard
                id="ex21" n={21} tone="indigo" tag="Pág. 13 (Izq)"
                title={tex`\( f(x) = \log_{2/3}(4-x) + 2 \)`}
                consigna={CONSIGNA_LOG}
                description="Transformación compuesta con desplazamiento vertical."
              >
                <Row label="Dominio">{tex`\(4 - x > 0 \implies (-\infty, 4)\)`}</Row>
                <Row label="Imagen">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Asíntota Vertical">{tex`\(x = 4\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = \frac{\ln 4}{\ln(2/3)} + 2 \approx -1{,}42\)`}</Row>
                <Row label="Cero">{tex`\(\log_{2/3}(4-x) = -2 \implies 4-x = (2/3)^{-2} = \frac{9}{4} \implies x = 1{,}75\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{1{,}75\}\)`, tex`\(C^+ = (1{,}75; 4)\)`, tex`\(C^- = (-\infty; 1{,}75)\)`, tex`\(C\uparrow = (-\infty, 4)\)`]} />
                <ExerciseChart id="log7" />
              </ExerciseCard>

              <ExerciseCard
                id="ex22" n={22} tone="indigo" tag="Pág. 13 (Der)"
                title={tex`\( f(x) = \log_4(x+1) - 3 \)`}
                consigna={CONSIGNA_LOG}
                description={tex`Cero alejado de gran magnitud debido a la potencia \(4^3 = 64\).`}
              >
                <Row label="Dominio">{tex`\(x + 1 > 0 \implies (-1, +\infty)\)`}</Row>
                <Row label="Imagen">{tex`\(\mathbb{R}\)`}</Row>
                <Row label="Asíntota Vertical">{tex`\(x = -1\)`}</Row>
                <Row label="Ordenada al origen">{tex`\(f(0) = \log_4(1) - 3 = 0 - 3 = -3\)`}</Row>
                <Row label="Cero">{tex`\(\log_4(x+1) = 3 \implies x + 1 = 4^3 = 64 \implies x = 63\)`}</Row>
                <SignSets items={[tex`\(C^0 = \{63\}\)`, tex`\(C^+ = (63, +\infty)\)`, tex`\(C^- = (-1, 63)\)`, tex`\(C\uparrow = (-1, +\infty)\)`]} />
                <ExerciseChart id="log8" />
              </ExerciseCard>
            </SwappableList>
          </section>

          {/* ───────── SECCIÓN III · INVERSAS (#23 y #24) ───────── */}
          <section id="inversas" className="space-y-6">
            <SectionHeading badge="Sección III" tone="emerald">
              {tex`Inversión Analítica y Simetría (\(f \leftrightarrow f^{-1}\)) (Páginas 14 a 16)`}
            </SectionHeading>
            <SwappableList id="exp_3" start={23} className="m-0 list-none space-y-8 p-0">
              <ExerciseCard
                id="ex23" n={23} tone="emerald" variant="wide"
                tag="Caso de Estudio 1 (Páginas 14 y 15)"
                title={tex`\( f(x) = 2^{x-3} - 5 \iff f^{-1}(x) = \log_2(x+5) + 3 \)`}
              >
                <InverseAnalysis
                  direct={{
                    title: tex`Función Directa: \(f(x) = 2^{x-3} - 5\)`,
                    rows: [
                      ['Dominio', tex`\(\mathbb{R}\)`],
                      ['Imagen', tex`\((-5, +\infty)\)`],
                      ['Asíntota Horizontal', tex`\(y = -5\)`],
                      ['Intersección con Eje Y', tex`\((0; \, -4{,}875)\)`],
                      ['Intersección con Eje X (Cero)', tex`\((5{,}32; \, 0)\)`],
                    ],
                  }}
                  inverse={{
                    title: tex`Función Inversa: \(f^{-1}(x) = \log_2(x+5) + 3\)`,
                    rows: [
                      ['Dominio', tex`\((-5, +\infty)\)`, '= Imagen de f'],
                      ['Imagen', tex`\(\mathbb{R}\)`, '= Dominio de f'],
                      ['Asíntota Vertical', tex`\(x = -5\)`, '= AH reflejada'],
                      ['Intersección con Eje Y', tex`\((0; \, 5{,}32)\)`, '= Cero reflejado'],
                      ['Intersección con Eje X (Cero)', tex`\((-4{,}875; \, 0)\)`, '= Ord. origen reflejada'],
                    ],
                  }}
                  steps={[
                    tex`Escribir con variables intercambiadas: \( x = 2^{y-3} - 5 \)`,
                    tex`Aislar término exponencial: \( x + 5 = 2^{y-3} \)`,
                    tex`Aplicar logaritmo en base 2: \( \log_2(x+5) = y - 3 \)`,
                    tex`Despeje de y: \( y = \log_2(x+5) + 3 \implies f^{-1}(x) = \log_2(x+5) + 3 \)`,
                  ]}
                  chartId="inv1"
                  chartCaption={tex`Gráfica Dual y Simetría axial respecto a la recta identidad \(y = x\):`}
                />
              </ExerciseCard>

              <ExerciseCard
                id="ex24" n={24} tone="emerald" variant="wide"
                tag="Caso de Estudio 2 (Página 16)"
                title={tex`\( f(x) = \left(\frac{1}{3}\right)^{x+2} - 4 \iff f^{-1}(x) = \log_{1/3}(x+4) - 2 \)`}
              >
                <InverseAnalysis
                  direct={{
                    title: tex`Función Directa: \(f(x) = (1/3)^{x+2} - 4\)`,
                    rows: [
                      ['Dominio', tex`\(\mathbb{R}\)`],
                      ['Imagen', tex`\((-4, +\infty)\)`],
                      ['Asíntota Horizontal', tex`\(y = -4\)`],
                      ['Intersección Eje Y', tex`\(f(0) = \frac{1}{9} - 4 = -\frac{35}{9} \approx -3{,}89\)`],
                      ['Cero', tex`\((1/3)^{x+2} = 4 \implies x = \frac{\log 4}{\log(1/3)} - 2 \approx -3{,}26\)`],
                    ],
                  }}
                  inverse={{
                    title: tex`Función Inversa: \(f^{-1}(x) = \log_{1/3}(x+4) - 2\)`,
                    rows: [
                      ['Dominio', tex`\((-4, +\infty)\)`],
                      ['Imagen', tex`\(\mathbb{R}\)`],
                      ['Asíntota Vertical', tex`\(x = -4\)`],
                      ['Intersección Eje Y', tex`\(f^{-1}(0) = \log_{1/3}(4) - 2 \approx -3{,}26\)`],
                      ['Cero', tex`\(\log_{1/3}(x+4) = 2 \implies x+4 = 1/9 \implies x = -3{,}89\)`],
                    ],
                  }}
                  steps={[
                    tex`Escribir con variables intercambiadas: \( x = \left(\frac{1}{3}\right)^{y+2} - 4 \)`,
                    tex`Aislar término exponencial: \( x + 4 = \left(\frac{1}{3}\right)^{y+2} \)`,
                    tex`Aplicar logaritmo base 1/3: \( \log_{1/3}(x+4) = y + 2 \)`,
                    tex`Despeje de y: \( y = \log_{1/3}(x+4) - 2 \implies f^{-1}(x) = \log_{1/3}(x+4) - 2 \)`,
                  ]}
                  chartId="inv2"
                  chartCaption={tex`Gráfica Dual y Simetría axial respecto a la recta identidad \(y = x\):`}
                />
              </ExerciseCard>
            </SwappableList>
          </section>

          {/* ───────── SECCIÓN IV · EXTRA (#25 y #26) ───────── */}
          <section id="propuestos" className="space-y-6">
            <SectionHeading badge="Sección IV" tone="slate">Consolidación Práctica y Ecuaciones</SectionHeading>
            <SwappableList id="exp_4" start={25} className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
              <ExerciseCard
                id="ex25" n={25} tone="slate" tag="Problema Adicional 1"
                title={tex`Análisis con Base Neperiana (\(e\))`}
                description={tex`Determina analíticamente el dominio, imagen, asíntota horizontal y la función inversa de \( g(x) = e^{x-1} - 2 \).`}
                summary="Ver Solución Paso a Paso"
              >
                <div className="space-y-1 font-mono">
                  <p>{tex`• \(\text{Dom}(g) = \mathbb{R}\)`}</p>
                  <p>{tex`• \(\text{Im}(g) = (-2, +\infty)\)`}</p>
                  <p>{tex`• Asíntota Horizontal: \(y = -2\)`}</p>
                  <p>{tex`• Despeje: \(x = e^{y-1} - 2 \implies x+2 = e^{y-1} \implies \ln(x+2) = y - 1\)`}</p>
                  <p className="font-bold text-emerald-700">{tex`• Inversa: \(g^{-1}(x) = \ln(x+2) + 1\)`}</p>
                </div>
              </ExerciseCard>

              <ExerciseCard
                id="ex26" n={26} tone="slate" tag="Problema Adicional 2"
                title="Ecuación con Propiedad de Producto"
                description={tex`Resuelve para \(x \in \mathbb{R}\): \( \log_2(x) + \log_2(x-2) = 3 \).`}
                summary="Ver Solución Paso a Paso"
              >
                <div className="space-y-1 font-mono">
                  <p>{tex`• Restricción de dominio: \(x > 0 \land x-2 > 0 \implies x > 2\)`}</p>
                  <p>{tex`• Producto: \(\log_2(x(x-2)) = 3 \implies x^2 - 2x = 2^3 = 8\)`}</p>
                  <p>{tex`• Cuadrática: \(x^2 - 2x - 8 = 0 \implies (x-4)(x+2) = 0\)`}</p>
                  <p>{tex`• Descarte: \(x = -2\) no pertenece al dominio del logaritmo.`}</p>
                  <p className="font-bold text-emerald-700">{tex`• Solución única: \(x = 4\)`}</p>
                </div>
              </ExerciseCard>
            </SwappableList>
          
            <h3 className="mb-0 pt-4 border-l-4 border-slate-700 pl-3 text-lg font-bold tracking-normal text-slate-900">
              Modelo de evaluación (análisis completo e inversa)
            </h3>
            <SwappableList id="exp_5" start={27} className="m-0 list-none space-y-8 p-0">
              <ExerciseCard
                id="ex27" n={27} tone="emerald" variant="wide"
                tag="Evaluación · Punto 1"
                title={tex`\( f(x) = \log_2(x+5) \iff f^{-1}(x) = 2^x - 5 \)`}
              >
                <InverseAnalysis
                  direct={{
                    title: tex`Función Directa: \(f(x) = \log_2(x+5)\)`,
                    rows: [
                      ['Dominio', tex`\(x + 5 > 0 \implies (-5, +\infty)\)`],
                      ['Imagen', tex`\(\mathbb{R}\)`],
                      ['Asíntota Vertical', tex`\(x = -5\)`],
                      ['Intersección Eje Y', tex`\(f(0) = \log_2(5) \approx 2{,}32 \implies (0;\, 2{,}32)\)`],
                      ['Intersección Eje X (Cero)', tex`\(\log_2(x+5)=0 \implies x+5=2^0=1 \implies x=-4 \implies (-4;\, 0)\)`],
                      ['Positividad y Negatividad', tex`\(C^0 = \{-4\} \mid C^+ = (-4, +\infty) \mid C^- = (-5, -4)\)`],
                      ['Crecimiento / Decrecimiento', tex`\(C\uparrow = (-5, +\infty) \mid C\downarrow = \emptyset\)`],
                    ],
                  }}
                  inverse={{
                    title: tex`Función Inversa: \(f^{-1}(x) = 2^x - 5\)`,
                    rows: [
                      ['Dominio', tex`\(\mathbb{R}\)`, '= Imagen de f'],
                      ['Imagen', tex`\((-5, +\infty)\)`, '= Dominio de f'],
                      ['Asíntota Horizontal', tex`\(y = -5\)`, '= AV reflejada'],
                      ['Intersección Eje Y', tex`\(f^{-1}(0) = 2^0 - 5 = -4 \implies (0;\, -4)\)`, '= Cero reflejado'],
                      ['Intersección Eje X (Cero)', tex`\(2^x - 5 = 0 \implies x = \log_2(5) \approx 2{,}32 \implies (2{,}32;\, 0)\)`, '= Ord. origen reflejada'],
                      ['Positividad y Negatividad', tex`\(C^0 = \{\log_2 5\} \mid C^+ = (\log_2 5, +\infty) \mid C^- = (-\infty, \log_2 5)\)`],
                      ['Crecimiento / Decrecimiento', tex`\(C\uparrow = \mathbb{R} \mid C\downarrow = \emptyset\)`],
                    ],
                  }}
                  steps={[
                    tex`Escribir con variables intercambiadas: \( x = \log_2(y + 5) \)`,
                    tex`Aplicar definición de logaritmo: \( 2^x = y + 5 \)`,
                    tex`Despeje de y: \( y = 2^x - 5 \implies f^{-1}(x) = 2^x - 5 \)`,
                  ]}
                  chartId="inv3"
                  chartCaption={tex`Gráfica Dual y Simetría axial respecto a la recta identidad \(y = x\):`}
                />
              </ExerciseCard>

              <ExerciseCard
                id="ex28" n={28} tone="emerald" variant="wide"
                tag="Evaluación · Punto 2"
                title={tex`\( f(x) = 3^{x+1} - 9 \iff f^{-1}(x) = \log_3(x+9) - 1 \)`}
              >
                <InverseAnalysis
                  direct={{
                    title: tex`Función Directa: \(f(x) = 3^{x+1} - 9\)`,
                    rows: [
                      ['Dominio', tex`\(\mathbb{R}\)`],
                      ['Imagen', tex`\((-9, +\infty)\)`],
                      ['Asíntota Horizontal', tex`\(y = -9\)`],
                      ['Intersección Eje Y', tex`\(f(0) = 3^{0+1} - 9 = 3 - 9 = -6 \implies (0;\, -6)\)`],
                      ['Intersección Eje X (Cero)', tex`\(3^{x+1} = 9 = 3^2 \implies x + 1 = 2 \implies x = 1 \implies (1;\, 0)\)`],
                      ['Positividad y Negatividad', tex`\(C^0 = \{1\} \mid C^+ = (1, +\infty) \mid C^- = (-\infty, 1)\)`],
                      ['Crecimiento / Decrecimiento', tex`\(C\uparrow = \mathbb{R} \mid C\downarrow = \emptyset\)`],
                    ],
                  }}
                  inverse={{
                    title: tex`Función Inversa: \(f^{-1}(x) = \log_3(x+9) - 1\)`,
                    rows: [
                      ['Dominio', tex`\((-9, +\infty)\)`, '= Imagen de f'],
                      ['Imagen', tex`\(\mathbb{R}\)`, '= Dominio de f'],
                      ['Asíntota Vertical', tex`\(x = -9\)`, '= AH reflejada'],
                      ['Intersección Eje Y', tex`\(f^{-1}(0) = \log_3(9) - 1 = 2 - 1 = 1 \implies (0;\, 1)\)`, '= Cero reflejado'],
                      ['Intersección Eje X (Cero)', tex`\(\log_3(x+9) = 1 \implies x + 9 = 3 \implies x = -6 \implies (-6;\, 0)\)`, '= Ord. origen reflejada'],
                      ['Positividad y Negatividad', tex`\(C^0 = \{-6\} \mid C^+ = (-6, +\infty) \mid C^- = (-9, -6)\)`],
                      ['Crecimiento / Decrecimiento', tex`\(C\uparrow = (-9, +\infty) \mid C\downarrow = \emptyset\)`],
                    ],
                  }}
                  steps={[
                    tex`Escribir con variables intercambiadas: \( x = 3^{y+1} - 9 \)`,
                    tex`Aislar término exponencial: \( x + 9 = 3^{y+1} \)`,
                    tex`Aplicar logaritmo en base 3: \( \log_3(x + 9) = y + 1 \)`,
                    tex`Despeje de y: \( y = \log_3(x + 9) - 1 \implies f^{-1}(x) = \log_3(x + 9) - 1 \)`,
                  ]}
                  chartId="inv4"
                  chartCaption={tex`Gráfica Dual y Simetría axial respecto a la recta identidad \(y = x\):`}
                />
              </ExerciseCard>
            </SwappableList>
          </section></GuideWorkspace>
        </main>

        <MaterialFooter
          whatsappHref={whatsappUrl('Hola! Vi el material de funciones exponenciales y logarítmicas y quisiera consultar por clases.')}
        />
      </div>
    </ProgressProvider>
  );
}