// lib/material/limites-data.js
// Producción de "Límites y continuidad" (5.º año): ejercicios 1 a 6 con respuestas y resolución.
// Adaptado de la secuencia didáctica de Secundaria Aprende · CABA.

export const LEVELS = [
  {
    id: 'produccion',
    tone: 'indigo',
    badge: 'Producción',
    title: 'Ejercicios para resolver y autocorregir',
    exercises: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'evaluacion',
    tone: 'rose',
    badge: 'Evaluación',
    title: 'Modelo de evaluación · Tema 3',
    exercises: [7, 8, 9, 10],
  },
];

export const TOTAL_EXERCISES = LEVELS.reduce(
  (sum, level) => sum + level.exercises.length,
  0,
);

const tex = String.raw;
const li = (items) => items.map((s) => `<li>${s}</li>`).join('');
const p = (s) => `<p>${s}</p>`;
const alpha = (items) => `<ol class="list-[lower-alpha] space-y-1.5 pl-5">${li(items)}</ol>`;

// Auxiliares de la evaluación (Tema 3)
const cases = (name, ...rows) => tex`\( ${name}(x) = \begin{cases} ${rows.join(tex` \\ `)} \end{cases} \)`;
const ul = (items) => `<ul class="space-y-1.5 list-disc pl-4">${li(items)}</ul>`;

// Tabla del punto 4. `solved` = tabla completa; `given` = lo que trae el enunciado (las celdas vacías se resaltan al resolver).
const T_HEAD = [
  tex`\(f(a)\)`,
  tex`\(\displaystyle\lim_{x\to a^-}f(x)\)`,
  tex`\(\displaystyle\lim_{x\to a^+}f(x)\)`,
  tex`\(\displaystyle\lim_{x\to a}f(x)\)`,
  tex`¿Continua en \(x=a\)?`,
];
const T_GIVEN = [
  ['−2', '−2', '4', '', ''],
  ['', '', '1', '1', ''],
  ['0', '', '', '', 'Sí'],
  ['−5', '−5', '', '', 'No'],
  ['8', '', '', 'No existe', ''],
];
const NHS = 'No hay datos suficientes';
const T_SOLVED = [
  ['−2', '−2', '4', 'No existe', 'No'],
  [NHS, '1', '1', '1', NHS],
  ['0', '0', '0', '0', 'Sí'],
  ['−5', '−5', NHS, 'No existe', 'No'],
  ['8', NHS, NHS, 'No existe', 'No'],
];
const TH = 'border border-slate-300 bg-slate-100 p-2 font-semibold';
const TD = 'h-9 border border-slate-200 p-2';
const table = (rows, given) =>
  `<div class="overflow-x-auto"><table class="w-full min-w-[26rem] border-collapse text-center text-xs">` +
  `<thead><tr>${T_HEAD.map((h) => `<th class="${TH}">${h}</th>`).join('')}</tr></thead><tbody>` +
  rows
    .map((row, i) => `<tr>${row.map((cell, j) => {
      const filled = given && given[i][j] === '' ; // celda que resolvió el alumno
      return `<td class="${TD}${filled ? ' bg-emerald-50 font-semibold text-emerald-800' : ''}">${cell}</td>`;
    }).join('')}</tr>`)
    .join('') +
  `</tbody></table></div>`;

export const EXERCISES = {
  1: {
    tone: 'blue', tag: 'Ejercicio 1',
    title: 'Leer límites en un gráfico',
    body:
      p('Observá el gráfico de <em>g</em> y respondé.') +
      alpha([
        tex`¿Cuánto vale el límite de \(g\) cuando \(x\to-2\)? ¿Y \(g(-2)\)?`,
        tex`Calculá los límites laterales en \(x=1\) y el valor de \(g(1)\).`,
        tex`¿Cuánto valen los límites laterales en \(x=3\)?`,
        tex`¿A qué valor se acerca \(g(x)\) cuando \(x\to+\infty\)?`,
        'Indicá en qué valores <em>g</em> es discontinua y clasificá cada discontinuidad.',
      ]) +
      p(tex`<em>Aclaración: en \(x=1\) el punto lleno está a altura \(0{,}5\).</em>`),
    bodyChart: 'limEj1',
    answer: alpha([
      tex`\(\lim_{x\to-2}g(x)=0\) y \(g(-2)=3\): discontinuidad <strong>evitable</strong>.`,
      tex`Por izquierda \(3\), por derecha \(0{,}5\) y \(g(1)=0{,}5\): discontinuidad <strong>de salto</strong>.`,
      tex`Por izquierda \(+\infty\) y por derecha \(-\infty\): discontinuidad <strong>esencial</strong> (asíntota vertical \(x=3\)).`,
      tex`Se acerca a \(0\) (asíntota horizontal \(y=0\)).`,
      tex`Discontinua en \(x=-2\) (evitable), \(x=1\) (de salto) y \(x=3\) (esencial, infinita).`,
    ]),
    steps: li([
      'El límite en un punto depende de hacia dónde se acerca la curva, no del valor aislado que tenga la función ahí.',
      tex`En \(x=-2\): la recta se acerca a la altura \(0\) (círculo vacío), pero el punto lleno está en \(3\). El límite existe y es distinto de \(g(-2)\): evitable.`,
      tex`En \(x=1\): por izquierda la recta llega a la altura \(3\) (círculo vacío); por derecha la curva arranca en \(0{,}5\), que además es el valor \(g(1)\). Laterales distintos: salto.`,
      tex`En \(x=3\): la curva sube sin límite por la izquierda y baja sin límite por la derecha. Hay una asíntota vertical: esencial.`,
      tex`Cuando \(x\) crece, la rama de la derecha se pega al eje \(x\) por debajo: el límite es \(0\) y \(y=0\) es asíntota horizontal.`,
    ]),
  },
  2: {
    tone: 'indigo', tag: 'Ejercicio 2',
    title: 'Calculá los siguientes límites',
    body: alpha([
      tex`\(\displaystyle\lim_{x\to2}(3x^2-5x)\)`,
      tex`\(\displaystyle\lim_{x\to-1}\frac{x^2-1}{x+1}\)`,
      tex`\(\displaystyle\lim_{x\to4}\frac{x^2-16}{x^2-3x-4}\)`,
      tex`\(\displaystyle\lim_{x\to0}\frac{x^2+5x}{2x}\)`,
      tex`\(\displaystyle\lim_{x\to3}\frac{x-3}{x^2-9}\)`,
    ]),
    answer: alpha([tex`\(2\)`, tex`\(-2\)`, tex`\(\dfrac{8}{5}\)`, tex`\(\dfrac{5}{2}\)`, tex`\(\dfrac{1}{6}\)`]),
    steps: li([
      tex`<strong>a)</strong> Polinomio: sustitución directa. \(3\cdot2^2-5\cdot2=12-10=2\).`,
      tex`<strong>b)</strong> Al reemplazar queda \(\frac00\). Factorizamos: \(\frac{(x-1)(x+1)}{x+1}=x-1\), que tiende a \(-2\).`,
      tex`<strong>c)</strong> Queda \(\frac00\). \(\frac{(x-4)(x+4)}{(x-4)(x+1)}=\frac{x+4}{x+1}\to\frac85\).`,
      tex`<strong>d)</strong> Queda \(\frac00\). Sacamos factor común: \(\frac{x(x+5)}{2x}=\frac{x+5}{2}\to\frac52\).`,
      tex`<strong>e)</strong> Queda \(\frac00\). \(\frac{x-3}{(x-3)(x+3)}=\frac{1}{x+3}\to\frac16\).`,
    ]),
  },
  3: {
    tone: 'indigo', tag: 'Ejercicio 3',
    title: 'Límites en el infinito',
    body:
      p('Calculá los límites e indicá si la función tiene asíntota horizontal.') +
      alpha([
        tex`\(\displaystyle\lim_{x\to+\infty}\frac{3x^2+1}{x^2-4}\)`,
        tex`\(\displaystyle\lim_{x\to+\infty}\frac{5x-2}{x^2+1}\)`,
        tex`\(\displaystyle\lim_{x\to+\infty}\frac{4x^3-x}{2x^3+7}\)`,
        tex`\(\displaystyle\lim_{x\to+\infty}\frac{x^2+1}{x-2}\)`,
      ]),
    answer: alpha([
      tex`\(3\): asíntota horizontal \(y=3\).`,
      tex`\(0\): asíntota horizontal \(y=0\).`,
      tex`\(2\): asíntota horizontal \(y=2\).`,
      tex`\(+\infty\): no tiene asíntota horizontal (tiene asíntota oblicua \(y=x+2\)).`,
    ]),
    steps: li([
      'En una función racional decide el cociente de los términos de mayor grado.',
      tex`<strong>a)</strong> Mismo grado: cociente de coeficientes principales, \(\frac31=3\).`,
      tex`<strong>b)</strong> Grado del numerador menor que el del denominador: el límite es \(0\).`,
      tex`<strong>c)</strong> Mismo grado: \(\frac42=2\).`,
      tex`<strong>d)</strong> El numerador tiene un grado más: crece sin límite, \(+\infty\). Dividiendo, \(\frac{x^2+1}{x-2}=x+2+\frac{5}{x-2}\), por eso la asíntota oblicua es \(y=x+2\).`,
    ]),
  },
  4: {
    tone: 'emerald', tag: 'Ejercicio 4',
    title: 'Asíntotas',
    body:
      p(tex`Hallá las asíntotas verticales y horizontales de cada función. En \(g\), explicá por qué \(x=3\) no es asíntota vertical.`) +
      p(tex`\(\displaystyle f(x)=\frac{x+1}{x^2-4}\qquad g(x)=\frac{x^2-9}{x-3}\)`),
    charts: ['limEj4f', 'limEj4g'],
    answer: alpha([
      tex`\(f\): asíntotas verticales \(x=2\) y \(x=-2\); asíntota horizontal \(y=0\).`,
      tex`\(g\): no tiene asíntota vertical, porque en \(x=3\) da \(\frac00\); al simplificar queda \(x+3\), así que hay un <strong>agujero</strong> en \((3;6)\).`,
    ]),
    steps: li([
      tex`<strong>\(f\):</strong> el denominador \(x^2-4=(x-2)(x+2)\) se anula en \(x=\pm2\) y el numerador no (\(3\) y \(-1\)): quedan \(\frac{k}{0}\), o sea asíntotas verticales.`,
      tex`<strong>\(f\):</strong> el grado del numerador (\(1\)) es menor que el del denominador (\(2\)): \(\lim_{x\to\pm\infty}f(x)=0\), asíntota horizontal \(y=0\).`,
      tex`<strong>\(g\):</strong> en \(x=3\) queda \(\frac00\). Factorizamos: \(\frac{(x-3)(x+3)}{x-3}=x+3\) para \(x\neq3\).`,
      tex`El límite es \(\lim_{x\to3}(x+3)=6\) (finito): no hay asíntota, sino un agujero en \((3;6)\). La gráfica es la recta \(y=x+3\) sin ese punto, por eso tampoco tiene asíntota horizontal.`,
    ]),
  },
  5: {
    tone: 'emerald', tag: 'Ejercicio 5',
    title: 'Continuidad en x = 2',
    body:
      p(tex`Analizá la continuidad de cada función en \(x=2\). Si es discontinua, clasificá la discontinuidad.`) +
      alpha([
        tex`\(f(x)=\begin{cases} x^2-1 & x\le2 \\ 3x-3 & x>2 \end{cases}\)`,
        tex`\(h(x)=\dfrac{x^2-4}{x-2}\)`,
      ]),
    charts: ['limEj5a', 'limEj5b'],
    answer: alpha([
      tex`\(f(2)=3\) y los dos laterales valen \(3\): es <strong>continua</strong>.`,
      tex`\(h(2)\) no existe y el límite es \(4\): discontinuidad <strong>evitable</strong> (se evita definiendo \(h(2)=4\)).`,
    ]),
    steps: li([
      tex`<strong>a)</strong> \(f(2)=2^2-1=3\). Por izquierda: \(\lim_{x\to2^-}(x^2-1)=3\). Por derecha: \(\lim_{x\to2^+}(3x-3)=3\). Se cumplen las tres condiciones.`,
      tex`<strong>b)</strong> \(x=2\) no está en el dominio, así que falla la condición 1.`,
      tex`<strong>b)</strong> Factorizamos: \(\frac{(x-2)(x+2)}{x-2}=x+2\), y \(\lim_{x\to2}(x+2)=4\). El límite existe: hay un agujero en \((2;4)\). Es evitable.`,
    ]),
  },
  6: {
    tone: 'amber', tag: 'Ejercicio 6',
    title: 'Hallar k',
    body:
      p(tex`Hallá el valor de \(k\) para que la función sea continua en \(x=3\).`) +
      p(tex`\(f(x)=\begin{cases} kx+1 & x<3 \\ x^2-2 & x\ge3 \end{cases}\)`),
    charts: ['limEj6'],
    answer: p(tex`Por izquierda \(3k+1\); por derecha y \(f(3)\) valen \(7\). Entonces \(3k+1=7\), <strong>\(k=2\)</strong>.`),
    steps: li([
      tex`Para ser continua en \(x=3\), los dos límites laterales tienen que coincidir con \(f(3)\).`,
      tex`Por izquierda: \(\lim_{x\to3^-}(kx+1)=3k+1\).`,
      tex`Por derecha y en el punto: \(\lim_{x\to3^+}(x^2-2)=7=f(3)\).`,
      tex`Igualamos: \(3k+1=7\Rightarrow k=2\). Con \(k=2\) la función es continua en todo \(\mathbb{R}\).`,
    ]),
  },

  // ================= Evaluación · Tema 3 =================
  7: {
    tone: 'rose', tag: 'Evaluación · Punto 1',
    title: cases('f', tex`x^2+2x-3 & \text{si } x < -1`, tex`2x-2 & \text{si } x \ge -1`),
    body: p(tex`Dada la función \(f\), decidí si \(f\) es continua en \(x=-1\), justificando claramente tu respuesta. Luego representala gráficamente.`),
    charts: ['limEj7'],
    answer: ul([
      tex`\(f(-1)=2\cdot(-1)-2=-4\)`,
      tex`\(\lim_{x\to-1^-}f(x)=(-1)^2+2(-1)-3=-4\) · \(\lim_{x\to-1^+}f(x)=2(-1)-2=-4\)`,
      tex`<strong>Conclusión:</strong> como \(f(-1)=\lim_{x\to-1^-}f(x)=\lim_{x\to-1^+}f(x)=-4\), \(f\) es <strong>continua en \(x=-1\)</strong>.`,
    ]),
    steps: li([
      tex`Para ser continua en \(x=-1\) deben cumplirse las tres condiciones: que exista \(f(-1)\), que exista el límite y que el límite sea igual a \(f(-1)\).`,
      tex`<strong>Valor de la función:</strong> como \(-1\ge-1\) se usa la segunda rama: \(f(-1)=2\cdot(-1)-2=-4\).`,
      tex`<strong>Límite por izquierda</strong> (rama \(x^2+2x-3\), válida para \(x<-1\)): \(\lim_{x\to-1^-}(x^2+2x-3)=1-2-3=-4\).`,
      tex`<strong>Límite por derecha</strong> (rama \(2x-2\)): \(\lim_{x\to-1^+}(2x-2)=-2-2=-4\).`,
      tex`Los dos laterales valen \(-4\), así que el límite existe y vale \(-4\), igual que \(f(-1)\): se cumplen las tres condiciones.`,
      tex`<strong>Gráfico:</strong> la parábola \(x^2+2x-3=(x+3)(x-1)\) tiene su vértice justo en \((-1;-4)\), que es el punto donde empalma la recta \(y=2x-2\) (corta al eje \(x\) en \(x=1\) y al eje \(y\) en \(-2\)). No hay cortes.`,
    ]),
  },
  8: {
    tone: 'rose', tag: 'Evaluación · Punto 2',
    title: 'Construir un gráfico con cuatro condiciones',
    body:
      p(tex`Construí el gráfico de una función \(f\) que cumpla las cuatro condiciones siguientes:`) +
      alpha([
        tex`\(\text{Dom}(f)=[-3;5]\)`,
        tex`\(C^-=(-1;3)\)`,
        tex`Tiene una única discontinuidad en \(x=1\), y es esencial.`,
        tex`\(\displaystyle\lim_{x\to1^+}f(x)=-3\)`,
      ]),
    charts: ['limEj8'],
    answer:
      p('<strong>Una función posible</strong> (hay infinitas respuestas válidas):') +
      p(cases('f', tex`-x-1 & -3\le x\le1`, tex`\tfrac32x-\tfrac92 & 1<x\le5`)) +
      ul([
        tex`<strong>a)</strong> Dominio: \([-3;1]\cup(1;5]=[-3;5]\), con puntos llenos en \((-3;2)\) y \((5;3)\).`,
        tex`<strong>b)</strong> Ceros en \(x=-1\) y \(x=3\); negativa en \((-1;3)\) (incluido \(f(1)=-2<0\)) y positiva en \([-3;-1)\cup(3;5]\).`,
        tex`<strong>c)</strong> Cada rama es una recta (continua). En \(x=1\): \(\lim_{x\to1^-}f(x)=-2\) y \(\lim_{x\to1^+}f(x)=-3\): salto finito, o sea esencial.`,
        tex`<strong>d)</strong> \(\lim_{x\to1^+}\left(\tfrac32x-\tfrac92\right)=\tfrac32-\tfrac92=-3\) ✓.`,
      ]),
    steps: li([
      tex`<strong>Dominio.</strong> El gráfico existe solo entre \(x=-3\) y \(x=5\), con los extremos incluidos: puntos llenos en ambos.`,
      tex`<strong>\(C^-=(-1;3)\).</strong> La función es negativa exactamente en ese intervalo. Como el \(1\) pertenece al dominio y está dentro de \((-1;3)\), también \(f(1)\) tiene que ser negativo. En \(x=-1\) y \(x=3\) la gráfica toca el eje \(x\) (son los ceros) y fuera del intervalo queda por encima.`,
      tex`<strong>Discontinuidad en \(x=1\).</strong> Es la única y es esencial: dibujamos un salto. Por derecha el límite es \(-3\): la rama derecha arranca con un círculo vacío en \((1;-3)\).`,
      tex`<strong>Rama izquierda.</strong> Para tener un salto, el límite por izquierda debe ser distinto de \(-3\). Elegimos la recta que pasa por \((-3;2)\) y \((-1;0)\): \(y=-x-1\). En \(x=1\) vale \(-2\) y ponemos ahí \(f(1)=-2\) (punto lleno, negativo como pide \(C^-\)).`,
      tex`<strong>Rama derecha.</strong> Desde \((1;-3)\) hasta el cero \((3;0)\) y hasta el extremo \((5;3)\): \(y=\tfrac32x-\tfrac92\). Es negativa antes de \(3\) y positiva después.`,
      tex`<strong>Verificación final.</strong> Dominio \([-3;5]\) ✓ · ceros \(-1\) y \(3\), \(C^-=(-1;3)\) ✓ · única discontinuidad en \(x=1\) (esencial de salto) ✓ · \(\lim_{x\to1^+}f(x)=-3\) ✓.`,
      tex`<em>Otras respuestas también valen:</em> por ejemplo, con una asíntota vertical por izquierda en \(x=1\) (\(\lim_{x\to1^-}f(x)=-\infty\)) en lugar de un salto finito.`,
    ]),
  },
  9: {
    tone: 'rose', tag: 'Evaluación · Punto 3',
    title: tex`Leer el gráfico de \(g:\mathbb{R}\to\mathbb{R}\)`,
    body:
      p(tex`El siguiente gráfico corresponde a una función \(g:\mathbb{R}\to\mathbb{R}\).`) +
      p('Indicá:') +
      alpha([
        tex`los valores de los límites laterales en \(x=-1\), \(x=1\) y \(x=5\),`,
        'los puntos del dominio en los cuales hay discontinuidades,',
        tex`los intervalos de crecimiento y decrecimiento de la función \(g\),`,
        tex`el conjunto de ceros, de positividad y de negatividad de la función \(g\), y`,
        tex`el conjunto imagen, o recorrido, de la función \(g\).`,
      ]),
    bodyChart: 'limEj9',
    answer: alpha([
      tex`<strong>x = −1:</strong> \(\lim_{x\to-1^-}g(x)=3\) y \(\lim_{x\to-1^+}g(x)=1\). <strong>x = 1:</strong> ambos laterales valen \(-1\). <strong>x = 5:</strong> ambos laterales valen \(3\).`,
      tex`Discontinuidades en <strong>\(x=-1\)</strong> (esencial, de salto finito) y en <strong>\(x=1\)</strong> (evitable). En \(x=5\) es continua.`,
      tex`Crece en \((-\infty;-2)\cup(1;5)\) y decrece en \((-2;1)\cup(5;+\infty)\).`,
      tex`\(C^0=\{-4;\,0;\,2;\,6\}\) · \(C^+=(-4;0)\cup\{1\}\cup(2;6)\) · \(C^-=(-\infty;-4)\cup(0;1)\cup(1;2)\cup(6;+\infty)\)`,
      tex`\(\text{Im}(g)=(-\infty;4]\)`,
    ]),
    steps: li([
      tex`<strong>El gráfico corresponde a</strong> \(g(x)=-(x+2)^2+4\) si \(x<-1\) (parábola con vértice \((-2;4)\) y raíz \((-4;0)\), abierta en \((-1;3)\)); \(g(x)=-x\) si \(-1\le x<1\); \(g(1)=2\); \(g(x)=x-2\) si \(1<x\le5\) y \(g(x)=-3x+18\) si \(x>5\).`,
      tex`<strong>a)</strong> En \(x=-1\): por izquierda la parábola llega a \(-(-1+2)^2+4=3\) (círculo vacío) y por derecha el segmento arranca en \(g(-1)=1\) (punto lleno). En \(x=1\): los dos tramos se acercan a \(-1\) (círculo vacío) y el punto aislado está en \(g(1)=2\). En \(x=5\): \(x-2\to3\) y \(-3x+18\to3\).`,
      tex`<strong>b)</strong> En \(x=-1\) los laterales existen pero son distintos (\(3\ne1\)): salto, esencial. En \(x=1\) el límite existe (\(-1\)) pero es distinto de \(g(1)=2\): evitable. En \(x=5\) límite y valor coinciden: continua (aunque el gráfico tiene un «pico»).`,
      tex`<strong>c)</strong> La parábola crece hasta su vértice en \(x=-2\) y después decrece. Entre \(x=-2\) y \(x=1\) los valores siguen bajando, incluso a través del salto en \(x=-1\) (de \(3\) a \(1\)): decrece en \((-2;1)\). Como \(g(1)=2\) queda por encima de lo que viene después, \(x=1\) se deja afuera; de \(1\) a \(5\) crece y para \(x>5\) decrece.`,
      tex`<strong>d)</strong> Ceros: \(-x^2-4x=0\) en la rama de la parábola da \(x=-4\) (el \(0\) no pertenece a esa rama); \(-x=0\Rightarrow x=0\); \(x-2=0\Rightarrow x=2\); \(-3x+18=0\Rightarrow x=6\). Signos: negativa antes de \(-4\); positiva entre \(-4\) y \(0\); negativa entre \(0\) y \(2\) salvo en el punto aislado \(g(1)=2>0\); positiva entre \(2\) y \(6\); negativa después de \(6\).`,
      tex`<strong>e)</strong> El máximo valor es \(4\) (vértice de la parábola, que sí pertenece al gráfico) y hacia abajo no hay cota. Los demás tramos quedan por debajo de \(4\): \(\text{Im}(g)=(-\infty;4]\).`,
    ]),
  },
  10: {
    tone: 'rose', tag: 'Evaluación · Punto 4',
    title: 'Completar la tabla',
    body:
      p(tex`En cada fila se indican algunos datos sobre una función \(f\) cualquiera, diferente en cada renglón. Completá las celdas vacías según corresponda: a) con el valor que puede o no tomar, b) indicando «no existe», c) indicando si es continua o no y d) indicando «no hay datos suficientes».`) +
      table(T_GIVEN),
    answer:
      table(T_SOLVED, T_GIVEN) +
      '<p class="mt-2 text-xs">Las celdas en verde son las que se completaron.</p>',
    steps: li([
      tex`<strong>Fila 1.</strong> Los laterales son distintos (\(-2\ne4\)), así que \(\lim_{x\to a}f(x)\) <strong>no existe</strong>. Sin límite falla la condición 2: <strong>no es continua</strong>.`,
      tex`<strong>Fila 2.</strong> Si el límite existe y vale \(1\), los dos laterales valen \(1\): \(\lim_{x\to a^-}f(x)=1\). Pero nada dice qué pasa en el punto: \(f(a)\) puede ser \(1\), otro valor, o no existir. Entonces \(f(a)\): <strong>no hay datos suficientes</strong>, y la continuidad (que requiere \(f(a)=1\)) también.`,
      tex`<strong>Fila 3.</strong> Si es continua en \(a\), se cumplen las tres condiciones: el límite existe y es igual a \(f(a)=0\). Luego \(\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=\lim_{x\to a}f(x)=0\).`,
      tex`<strong>Fila 4.</strong> Se sabe que \(\lim_{x\to a^-}f(x)=f(a)=-5\) y que no es continua. Si el límite existiera valdría \(-5\) y sería continua, lo cual es falso: \(\lim_{x\to a}f(x)\) <strong>no existe</strong>. La falla está del lado derecho: \(\lim_{x\to a^+}f(x)\) es distinto de \(-5\) o no existe, pero no se puede decir cuánto vale: <strong>no hay datos suficientes</strong>.`,
      tex`<strong>Fila 5.</strong> El límite no existe, así que falla la condición 2 y <strong>no es continua</strong>, más allá de que \(f(a)=8\). Los laterales pueden ser dos valores distintos, o alguno puede no existir: para \(\lim_{x\to a^-}f(x)\) y \(\lim_{x\to a^+}f(x)\) <strong>no hay datos suficientes</strong>.`,
    ]),
  },
};
