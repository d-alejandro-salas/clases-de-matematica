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
];

export const TOTAL_EXERCISES = LEVELS.reduce(
  (sum, level) => sum + level.exercises.length,
  0,
);

const tex = String.raw;
const li = (items) => items.map((s) => `<li>${s}</li>`).join('');
const p = (s) => `<p>${s}</p>`;
const alpha = (items) => `<ol class="list-[lower-alpha] space-y-1.5 pl-5">${li(items)}</ol>`;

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
};
