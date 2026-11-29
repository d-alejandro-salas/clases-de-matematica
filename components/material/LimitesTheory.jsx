// components/material/LimitesTheory.jsx
import SectionHeading from './SectionHeading';
import ExerciseChart from './ExerciseChart';

const tex = String.raw;

const card = 'min-w-0 space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm';
const h3 = 'mb-0 border-l-4 pl-3 text-lg font-bold tracking-normal text-slate-900';
const formula = 'overflow-x-auto rounded bg-slate-50 p-3 text-center text-sm text-blue-800';
const note = 'rounded border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900';
const th = 'border-b border-slate-200 bg-slate-100 p-1.5 font-medium';
const td = 'border-b border-slate-100 p-1.5';

const X = ['0,9', '0,99', '0,999', '1', '1,001', '1,01', '1,1'];
const Y = ['1,9', '1,99', '1,999', '∄', '2,001', '2,01', '2,1'];

const TIPOS = [
  ['Evitable', tex`El límite existe, pero \(f(a)\) no existe o es distinto del límite.`, 'Un agujero (a veces con un punto «fuera de lugar»). Se «arregla» redefiniendo f(a) = límite.'],
  ['De salto', 'Los límites laterales existen, pero son distintos.', 'El gráfico salta de una altura a otra.'],
  ['Esencial (infinita)', tex`Algún límite lateral es \(+\infty\) o \(-\infty\).`, 'Hay una asíntota vertical.'],
];

export default function LimitesTheory() {
  return (
    <section id="teoria" className="scroll-mt-8 space-y-6">
      <SectionHeading badge="Teoría" tone="blue">Límites y continuidad: lo que necesitás saber</SectionHeading>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Idea de límite */}
        <div className={card}>
          <h3 className={`${h3} border-blue-600`}>1. La idea de límite</h3>
          <p className="text-sm text-slate-700">
            {tex`Tomemos \(f(x)=\dfrac{x^2-1}{x-1}\). Su dominio es \(\mathbb{R}-\{1\}\): en \(x=1\) el denominador se anula y la función no está definida. Veamos qué pasa cerca de \(1\):`}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[22rem] border-collapse text-center text-xs">
              <tbody>
                <tr><th className={th}>x</th>{X.map((v) => <td key={v} className={td}>{v}</td>)}</tr>
                <tr><th className={th}>f(x)</th>{Y.map((v, i) => <td key={i} className={`${td} font-semibold`}>{v}</td>)}</tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-700">
            {tex`Por izquierda y por derecha, las imágenes se acercan a \(2\). En el gráfico se ve como un «agujero» en \((1;2)\):`}
          </p>
          <div className={formula}>{tex`\( \displaystyle\lim_{x\to1}\frac{x^2-1}{x-1}=2 \)`}</div>
          <ExerciseChart id="limHole" />
          <p className="text-xs text-slate-600">
            <strong>Definición intuitiva:</strong>{' '}
            {tex`\(\lim_{x\to a}f(x)=L\) significa que \(f(x)\) se acerca tanto como queramos a \(L\) cuando \(x\) se acerca a \(a\) (sin llegar a valer \(a\)).`}
          </p>
          <div className={note}>
            El límite no depende de lo que pasa <em>en</em> a, sino <em>cerca</em> de a: la función puede no estar definida ahí, o valer otra cosa, y el límite existir igual.
          </div>
        </div>

        {/* 2. Laterales */}
        <div className={card}>
          <h3 className={`${h3} border-indigo-600`}>2. Límites laterales</h3>
          <p className="text-sm text-slate-700">
            {tex`A veces conviene mirar cada lado por separado: \(\lim_{x\to a^-}f(x)\) usa valores \(x<a\) (izquierda) y \(\lim_{x\to a^+}f(x)\) usa valores \(x>a\) (derecha).`}
          </p>
          <div className={formula}>
            {tex`\( f(x)=\begin{cases} x+1 & x<2 \\ x-3 & x\ge2 \end{cases} \)`}
          </div>
          <p className="text-sm text-slate-700">
            {tex`Por izquierda se usa \(x+1\) y por derecha \(x-3\): \(\lim_{x\to2^-}f(x)=3\) y \(\lim_{x\to2^+}f(x)=-1\). El gráfico «salta» en \(x=2\).`}
          </p>
          <ExerciseChart id="limJump" />
          <div className={note}>
            <strong>Propiedad:</strong> {tex`el límite en \(a\) existe si y solo si los dos laterales existen y son iguales. Acá \(3\neq-1\), así que el límite en \(x=2\) no existe.`}
          </div>
        </div>

        {/* 3. Cálculo */}
        <div className={card}>
          <h3 className={`${h3} border-emerald-600`}>3. Cálculo de límites</h3>
          <p className="text-sm text-slate-700">
            <strong>Sustitución directa.</strong> {tex`En polinomios, y en racionales cuando el denominador no se anula, se reemplaza \(x\) por el valor: \(\lim_{x\to2}(x^2+3x)=2^2+3\cdot2=10\).`}
          </p>
          <p className="text-sm text-slate-700">
            <strong>Indeterminación \(0/0\).</strong>{' '}
            {tex`Si al reemplazar queda \(\frac00\), no es ni \(0\) ni \(1\): numerador y denominador tienen un factor común \((x-a)\). Se factoriza, se simplifica y se vuelve a reemplazar.`}
          </p>
          <div className="space-y-2">
            <div className={formula}>{tex`\( \displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}=\lim_{x\to3}\frac{(x-3)(x+3)}{x-3}=\lim_{x\to3}(x+3)=6 \)`}</div>
            <div className={formula}>{tex`\( \displaystyle\lim_{x\to2}\frac{x^2-x-2}{x^2-4}=\lim_{x\to2}\frac{(x-2)(x+1)}{(x-2)(x+2)}=\frac{3}{4} \)`}</div>
          </div>
          <div className={note}>
            {tex`Si una racional da \(\frac00\) en \(x=a\), en el gráfico hay un «agujero» (no una asíntota). El límite calculado es la altura del agujero.`}
          </div>
        </div>

        {/* 4. Infinitos y AV */}
        <div className={card}>
          <h3 className={`${h3} border-rose-600`}>4. Límites infinitos y asíntotas verticales</h3>
          <p className="text-sm text-slate-700">
            {tex`Si al reemplazar queda \(\frac{k}{0}\) con \(k\neq0\), la función crece o decrece sin límite. Para saber el signo se miran los laterales. En \(f(x)=\frac{1}{x-3}\):`}
          </p>
          <div className={formula}>{tex`\( \displaystyle\lim_{x\to3^-}\frac{1}{x-3}=-\infty \qquad \lim_{x\to3^+}\frac{1}{x-3}=+\infty \)`}</div>
          <p className="text-xs text-slate-600">
            {tex`Si \(x\) es un poco menor que \(3\), el denominador es negativo y muy chico; si es un poco mayor, es positivo y muy chico.`}
          </p>
          <ExerciseChart id="limVert" />
          <div className={note}>
            <strong>Asíntota vertical:</strong> {tex`la recta \(x=a\) lo es si al menos un límite lateral en \(a\) es \(+\infty\) o \(-\infty\). En las racionales aparecen donde el denominador se anula y el numerador no.`}
          </div>
        </div>

        {/* 5. Infinito y AH */}
        <div className={card}>
          <h3 className={`${h3} border-amber-600`}>5. Límites en el infinito y asíntotas horizontales</h3>
          <p className="text-sm text-slate-700">
            {tex`Para ver qué pasa con \(f(x)\) cuando \(x\to\pm\infty\) en una racional, deciden los términos de mayor grado:`}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[24rem] border-collapse text-left text-xs">
              <thead><tr><th className={th}>Grados</th><th className={th}>Límite en el infinito</th><th className={th}>Asíntota</th></tr></thead>
              <tbody>
                <tr><td className={td}>{tex`grado num. \(<\) grado den.`}</td><td className={td}>{tex`\(0\)`}</td><td className={td}>{tex`horizontal \(y=0\)`}</td></tr>
                <tr><td className={td}>{tex`grado num. \(=\) grado den.`}</td><td className={td}>cociente de los coeficientes principales</td><td className={td}>horizontal, en ese valor</td></tr>
                <tr><td className={td}>{tex`grado num. \(=\) grado den. \(+1\)`}</td><td className={td}>{tex`\(+\infty\) o \(-\infty\)`}</td><td className={td}>oblicua (se halla dividiendo)</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-2">
            <div className={formula}>{tex`\( \displaystyle\lim_{x\to+\infty}\frac{2x^2-2}{x^2-x-6}=\frac21=2 \qquad \lim_{x\to\pm\infty}\frac{5x+1}{x^2+3}=0 \)`}</div>
            <div className={formula}>{tex`\( \displaystyle\lim_{x\to+\infty}\frac{x^2-x-2}{x-3}=+\infty \;\Rightarrow\; \text{asíntota oblicua } y=x+2 \)`}</div>
          </div>
        </div>

        {/* 6. Continuidad */}
        <div className={card}>
          <h3 className={`${h3} border-blue-600`}>6. Continuidad</h3>
          <p className="text-sm text-slate-700">
            Una función es continua en un punto si su gráfico pasa por ahí «sin cortes»: se puede dibujar sin levantar el lápiz. Formalmente, <strong>f es continua en x = a</strong> si se cumplen las tres condiciones:
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
            <li>{tex`existe \(f(a)\) (es decir, \(a\) pertenece al dominio);`}</li>
            <li>{tex`existe \(\lim_{x\to a}f(x)\) (los laterales son iguales);`}</li>
            <li>{tex`el límite es igual a \(f(a)\).`}</li>
          </ol>
          <p className="text-sm text-slate-700">Si falla alguna, f es <strong>discontinua</strong> en a. Tipos de discontinuidad:</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[26rem] border-collapse text-left text-xs">
              <thead><tr><th className={th}>Tipo</th><th className={th}>Qué pasa</th><th className={th}>Cómo se ve</th></tr></thead>
              <tbody>
                {TIPOS.map(([tipo, que, como]) => (
                  <tr key={tipo}><td className={`${td} font-semibold`}>{tipo}</td><td className={td}>{que}</td><td className={td}>{como}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={note}>
            <strong>Hallar k para que sea continua.</strong>{' '}
            {tex`En \(f(x)=\begin{cases} x^2+k & x<1 \\ 2x+3 & x\ge1 \end{cases}\) los laterales en \(x=1\) deben coincidir con \(f(1)\): \(1+k=5=f(1)\Rightarrow k=4\).`}
          </div>
        </div>
      </div>
    </section>
  );
}
