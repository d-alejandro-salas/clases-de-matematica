// lib/material/continuidad-data.js
// Guía "Continuidad" (funciones por partes): ejercicio 1 → tarjetas #1 a #9, ejercicio 2 → tarjetas #10 a #14.
// body / answer / steps son HTML propio con LaTeX (MathJax), igual que en polinomicas-data.js.

export const LEVELS = [
  {
    id: 'estudio',
    tone: 'blue',
    badge: 'Ejercicio 1',
    title: 'Estudiar la continuidad, clasificar y graficar',
    exercises: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  },
  {
    id: 'parametros',
    tone: 'indigo',
    badge: 'Ejercicio 2',
    title: 'Hallar a y b para que sea continua en todo su dominio',
    exercises: [10, 11, 12, 13, 14],
  },
];

export const TOTAL_EXERCISES = LEVELS.reduce(
  (sum, level) => sum + level.exercises.length,
  0,
);

const tex = String.raw;
const li = (items) => items.map((s) => `<li>${s}</li>`).join('');
const ul = (items) => `<ul class="space-y-1.5 list-disc pl-4">${li(items)}</ul>`;
const def = (name, ...rows) => tex`\( ${name}(x) = \begin{cases} ${rows.join(tex` \\ `)} \end{cases} \)`;

const consigna1 = '<p>Estudiá la continuidad de la función. Si es discontinua, clasificá la discontinuidad (evitable o esencial). Graficá la función.</p>';
const consigna2 = '<p>Encontrá los valores de <em>a</em> y de <em>b</em> para que la función sea continua en todo su dominio.</p>';

export const EXERCISES = {
  1: {
    tone: 'blue', tag: 'Ej. 1 · f(x)',
    title: def('f', tex`x & x \le 2`, tex`2x-2 & x > 2`),
    body: consigna1, charts: ['cont1'],
    answer: ul([
      tex`<strong>Punto a analizar:</strong> \(x=2\) (ahí cambia la fórmula).`,
      tex`\(f(2)=2\) · \(\lim_{x\to2^-}f(x)=2\) · \(\lim_{x\to2^+}f(x)=2\)`,
      tex`<strong>Conclusión:</strong> \(f\) es <strong>continua en \(\mathbb{R}\)</strong>.`,
    ]),
    steps: li([
      tex`Cada rama es un polinomio, y los polinomios son continuos: solo hay que estudiar \(x=2\).`,
      tex`Valor de la función: como \(2\le2\) se usa la primera rama, \(f(2)=2\).`,
      tex`Límite por izquierda: \(\lim_{x\to2^-}x=2\).`,
      tex`Límite por derecha: \(\lim_{x\to2^+}(2x-2)=4-2=2\).`,
      tex`Los laterales coinciden entre sí y con \(f(2)\): se cumplen las tres condiciones. El gráfico se dibuja sin levantar el lápiz.`,
    ]),
  },
  2: {
    tone: 'blue', tag: 'Ej. 1 · h(x)',
    title: def('h', tex`x+1 & x > 2`, tex`x-2 & x \le 2`),
    body: consigna1, charts: ['cont2'],
    answer: ul([
      tex`\(h(2)=0\) · \(\lim_{x\to2^-}h(x)=0\) · \(\lim_{x\to2^+}h(x)=3\)`,
      tex`Los laterales son distintos: el límite en \(x=2\) <strong>no existe</strong>.`,
      tex`<strong>Conclusión:</strong> discontinuidad <strong>esencial de salto finito</strong> (salto de \(3\)).`,
    ]),
    steps: li([
      tex`Cada rama es una recta: solo hay que estudiar \(x=2\), donde cambia la fórmula.`,
      tex`Como \(x\le2\) usa la rama \(x-2\): \(h(2)=2-2=0\).`,
      tex`Por izquierda (\(x<2\)): \(\lim_{x\to2^-}(x-2)=0\).`,
      tex`Por derecha (\(x>2\)): \(\lim_{x\to2^+}(x+1)=3\).`,
      tex`Como \(0\neq3\), no existe el límite. No es evitable: no alcanza con redefinir un valor para unir las dos ramas. Es esencial, de salto finito.`,
    ]),
  },
  3: {
    tone: 'blue', tag: 'Ej. 1 · p(x)',
    title: def('p', tex`x^2 & x < 2`, tex`5 & x = 2`, tex`-x+6 & x > 2`),
    body: consigna1, charts: ['cont3'],
    answer: ul([
      tex`\(p(2)=5\) · \(\lim_{x\to2^-}p(x)=4\) · \(\lim_{x\to2^+}p(x)=4\)`,
      tex`El límite existe (vale \(4\)) pero es distinto de \(p(2)\).`,
      tex`<strong>Conclusión:</strong> discontinuidad <strong>evitable</strong> en \(x=2\). Se evita redefiniendo \(p(2)=4\).`,
    ]),
    steps: li([
      tex`Las ramas \(x^2\) y \(-x+6\) son polinomios: solo hay que estudiar \(x=2\).`,
      tex`Valor de la función: \(p(2)=5\) (lo da la segunda línea).`,
      tex`Por izquierda: \(\lim_{x\to2^-}x^2=4\). Por derecha: \(\lim_{x\to2^+}(-x+6)=4\).`,
      tex`Existe el límite (\(=4\)), pero \(p(2)=5\neq4\): falla la tercera condición.`,
      tex`En el gráfico hay un «agujero» en \((2;4)\) y un punto aislado «fuera de lugar» en \((2;5)\). Es evitable.`,
    ]),
  },
  4: {
    tone: 'blue', tag: 'Ej. 1 · q(x)',
    title: def('q', tex`\tfrac{1}{2}x^2 & x \le 2`, tex`x^2+1 & x > 2`),
    body: consigna1, charts: ['cont4'],
    answer: ul([
      tex`\(q(2)=2\) · \(\lim_{x\to2^-}q(x)=2\) · \(\lim_{x\to2^+}q(x)=5\)`,
      tex`Los laterales son distintos: no existe el límite.`,
      tex`<strong>Conclusión:</strong> discontinuidad <strong>esencial de salto finito</strong> (salto de \(3\)).`,
    ]),
    steps: li([
      tex`Ambas ramas son polinomios: solo hay que estudiar \(x=2\).`,
      tex`\(q(2)=\tfrac12\cdot2^2=2\).`,
      tex`Por izquierda: \(\lim_{x\to2^-}\tfrac12x^2=2\). Por derecha: \(\lim_{x\to2^+}(x^2+1)=5\).`,
      tex`\(2\neq5\): el gráfico «salta» de altura \(2\) a altura \(5\). Es esencial.`,
    ]),
  },
  5: {
    tone: 'blue', tag: 'Ej. 1 · j(x)',
    title: def('j', tex`2x-1 & x \le 1`, tex`x-1 & x > 1`),
    body: consigna1, charts: ['cont5'],
    answer: ul([
      tex`\(j(1)=1\) · \(\lim_{x\to1^-}j(x)=1\) · \(\lim_{x\to1^+}j(x)=0\)`,
      tex`Los laterales son distintos: no existe el límite.`,
      tex`<strong>Conclusión:</strong> discontinuidad <strong>esencial de salto finito</strong> (salto de \(1\)).`,
    ]),
    steps: li([
      tex`Ambas ramas son rectas: solo hay que estudiar \(x=1\).`,
      tex`\(j(1)=2\cdot1-1=1\).`,
      tex`Por izquierda: \(\lim_{x\to1^-}(2x-1)=1\). Por derecha: \(\lim_{x\to1^+}(x-1)=0\).`,
      tex`\(1\neq0\): hay un salto de una unidad en \(x=1\). Es esencial.`,
    ]),
  },
  6: {
    tone: 'blue', tag: 'Ej. 1 · w(x)',
    title: def('w', tex`2x-1 & x \le 1`, tex`x-1 & x > 1`),
    body: consigna1 + '<p class="text-xs text-slate-500"><em>La guía repite acá la misma fórmula de j(x); se resuelve igual.</em></p>',
    charts: ['cont5'],
    answer: ul([
      tex`<strong>Es la misma función que \(j(x)\)</strong> (ejercicio #5).`,
      tex`\(w(1)=1\) · \(\lim_{x\to1^-}w(x)=1\) · \(\lim_{x\to1^+}w(x)=0\)`,
      tex`<strong>Conclusión:</strong> discontinuidad <strong>esencial de salto finito</strong> en \(x=1\) (salto de \(1\)).`,
    ]),
    steps: li([
      tex`Las fórmulas coinciden con las de \(j(x)\), así que el análisis y el gráfico son los mismos.`,
      tex`Valor: \(w(1)=1\). Laterales: por izquierda \(1\), por derecha \(0\).`,
      tex`Como los laterales son distintos, no existe el límite: es esencial de salto.`,
    ]),
  },
  7: {
    tone: 'blue', tag: 'Ej. 1 · p(x), 2.ª función',
    title: def('p', tex`x^2-1 & x < -1`, tex`x+1 & -1 \le x \le 2`, tex`-2x+7 & x > 2`),
    body: consigna1, charts: ['cont7'],
    answer: ul([
      tex`<strong>En \(x=-1\):</strong> \(p(-1)=0\) · laterales \(0\) y \(0\).`,
      tex`<strong>En \(x=2\):</strong> \(p(2)=3\) · laterales \(3\) y \(3\).`,
      tex`<strong>Conclusión:</strong> \(p\) es <strong>continua en \(\mathbb{R}\)</strong>.`,
    ]),
    steps: li([
      tex`Las tres ramas son polinomios; hay dos puntos de cambio: \(x=-1\) y \(x=2\).`,
      tex`\(x=-1\): \(p(-1)=-1+1=0\). Por izquierda: \(\lim_{x\to-1^-}(x^2-1)=0\). Por derecha: \(\lim_{x\to-1^+}(x+1)=0\). Se cumplen las tres condiciones.`,
      tex`\(x=2\): \(p(2)=2+1=3\). Por izquierda: \(\lim_{x\to2^-}(x+1)=3\). Por derecha: \(\lim_{x\to2^+}(-2x+7)=3\). Se cumplen las tres condiciones.`,
      tex`No hay puntos de discontinuidad: el gráfico se dibuja de corrido.`,
    ]),
  },
  8: {
    tone: 'blue', tag: 'Ej. 1 · g(x)',
    title: def('g', tex`x^2-1 & x \ne 1`, tex`3 & x = 1`),
    body: consigna1, charts: ['cont8'],
    answer: ul([
      tex`\(g(1)=3\) · \(\lim_{x\to1}g(x)=1^2-1=0\)`,
      tex`El límite existe pero es distinto de \(g(1)\).`,
      tex`<strong>Conclusión:</strong> discontinuidad <strong>evitable</strong> en \(x=1\). Se evita definiendo \(g(1)=0\).`,
    ]),
    steps: li([
      tex`Fuera de \(x=1\) la función es el polinomio \(x^2-1\) (continuo). Solo hay que estudiar \(x=1\).`,
      tex`El valor de la función en ese punto es \(g(1)=3\).`,
      tex`Para el límite no importa lo que vale en \(1\), sino cerca: \(\lim_{x\to1}(x^2-1)=0\).`,
      tex`\(0\neq3\): falla la tercera condición. Gráfico: parábola con un hueco en \((1;0)\) y un punto aislado en \((1;3)\).`,
    ]),
  },
  9: {
    tone: 'blue', tag: 'Ej. 1 · r(x)',
    title: def('r', tex`\dfrac{2}{x-1} & x < 1`, tex`2x-1 & x \ge 1`),
    body: consigna1, charts: ['cont9'],
    answer: ul([
      tex`\(r(1)=1\) · \(\lim_{x\to1^-}r(x)=-\infty\) · \(\lim_{x\to1^+}r(x)=1\)`,
      tex`Un límite lateral es infinito: hay una asíntota vertical \(x=1\) (por izquierda).`,
      tex`<strong>Conclusión:</strong> discontinuidad <strong>esencial infinita</strong> en \(x=1\).`,
    ]),
    steps: li([
      tex`La rama \(\frac{2}{x-1}\) es continua para \(x<1\) (no se anula el denominador) y \(2x-1\) es un polinomio: solo hay que estudiar \(x=1\).`,
      tex`Valor: \(r(1)=2\cdot1-1=1\).`,
      tex`Por izquierda: el numerador vale \(2\) y el denominador es un número negativo muy chico, así que \(\lim_{x\to1^-}\frac{2}{x-1}=-\infty\).`,
      tex`Por derecha: \(\lim_{x\to1^+}(2x-1)=1\).`,
      tex`Como un lateral es infinito, es esencial (no hay forma de «arreglarla»). La recta \(x=1\) es asíntota vertical por izquierda.`,
    ]),
  },

  // ---------------- Ejercicio 2: hallar a y b ----------------
  10: {
    tone: 'indigo', tag: 'Ej. 2 · g(x)',
    title: def('g', tex`x^2-1 & x < 3`, tex`2ax & x \ge 3`),
    body: consigna2, charts: ['cont10'],
    answer: ul([
      tex`Condición en \(x=3\): \(8 = 6a\).`,
      tex`<strong>\(a=\dfrac{4}{3}\)</strong>`,
    ]),
    steps: li([
      tex`Cada rama es un polinomio: la única condición está en \(x=3\), donde cambia la fórmula.`,
      tex`Por izquierda: \(\lim_{x\to3^-}(x^2-1)=9-1=8\).`,
      tex`Valor de la función (y límite por derecha): \(g(3)=2a\cdot3=6a\).`,
      tex`Para que sea continua, deben ser iguales: \(6a=8\Rightarrow a=\frac{8}{6}=\frac43\).`,
      tex`Verificación: con \(a=\frac43\), \(g(3)=\frac83\cdot3=8\), igual al límite por izquierda.`,
    ]),
  },
  11: {
    tone: 'indigo', tag: 'Ej. 2 · p(x)',
    title: def('p', tex`x & x < -2`, tex`bx^2 & x \ge -2`),
    body: consigna2, charts: ['cont11'],
    answer: ul([
      tex`Condición en \(x=-2\): \(-2 = 4b\).`,
      tex`<strong>\(b=-\dfrac{1}{2}\)</strong>`,
    ]),
    steps: li([
      tex`La única condición está en \(x=-2\).`,
      tex`Por izquierda: \(\lim_{x\to-2^-}x=-2\).`,
      tex`Valor de la función: \(p(-2)=b\cdot(-2)^2=4b\).`,
      tex`Igualamos: \(4b=-2\Rightarrow b=-\frac12\).`,
      tex`Verificación: \(p(-2)=-\frac12\cdot4=-2\).`,
    ]),
  },
  12: {
    tone: 'indigo', tag: 'Ej. 2 · z(x)',
    title: def('z', tex`-2 & x \le -1`, tex`ax-b & -1 < x < 1`, tex`3 & x \ge 1`),
    body: consigna2, charts: ['cont12'],
    answer: ul([
      tex`En \(x=-1\): \(-a-b=-2\) · En \(x=1\): \(a-b=3\).`,
      tex`<strong>\(a=\dfrac{5}{2}\)</strong> y <strong>\(b=-\dfrac{1}{2}\)</strong>`,
    ]),
    steps: li([
      tex`Hay dos puntos de cambio, \(x=-1\) y \(x=1\), así que salen dos ecuaciones con dos incógnitas.`,
      tex`En \(x=-1\): \(z(-1)=-2\) y por derecha \(\lim_{x\to-1^+}(ax-b)=-a-b\). Entonces \(-a-b=-2\), o sea \(a+b=2\).`,
      tex`En \(x=1\): por izquierda \(\lim_{x\to1^-}(ax-b)=a-b\) y \(z(1)=3\). Entonces \(a-b=3\).`,
      tex`Sumando las dos ecuaciones: \(2a=5\Rightarrow a=\frac52\). Reemplazando: \(b=2-\frac52=-\frac12\).`,
      tex`Verificación: \(ax-b=\frac52x+\frac12\) vale \(-2\) en \(x=-1\) y \(3\) en \(x=1\).`,
    ]),
  },
  13: {
    tone: 'indigo', tag: 'Ej. 2 · f(x)',
    title: def('f', tex`ax-b & x < 1`, tex`5 & x = 1`, tex`2ax+b & x > 1`),
    body: consigna2, charts: ['cont13'],
    answer: ul([
      tex`En \(x=1\): \(a-b=5\) y \(2a+b=5\).`,
      tex`<strong>\(a=\dfrac{10}{3}\)</strong> y <strong>\(b=-\dfrac{5}{3}\)</strong>`,
    ]),
    steps: li([
      tex`El único punto de cambio es \(x=1\), donde \(f(1)=5\). Los dos límites laterales deben valer \(5\).`,
      tex`Por izquierda: \(\lim_{x\to1^-}(ax-b)=a-b\). Entonces \(a-b=5\).`,
      tex`Por derecha: \(\lim_{x\to1^+}(2ax+b)=2a+b\). Entonces \(2a+b=5\).`,
      tex`Sumando: \(3a=10\Rightarrow a=\frac{10}{3}\). De la primera: \(b=a-5=-\frac53\).`,
      tex`Verificación: \(2a+b=\frac{20}{3}-\frac53=5\) ✓.`,
    ]),
  },
  14: {
    tone: 'indigo', tag: 'Ej. 2 · h(x)',
    title: def('h', tex`2x+3 & x < 1`, tex`ax+b & 1 \le x \le 5`, tex`2x-5 & x > 5`),
    body: consigna2, charts: ['cont14'],
    answer: ul([
      tex`En \(x=1\): \(a+b=5\) · En \(x=5\): \(5a+b=5\).`,
      tex`<strong>\(a=0\)</strong> y <strong>\(b=5\)</strong> (el tramo del medio es la constante \(5\)).`,
    ]),
    steps: li([
      tex`Hay dos puntos de cambio: \(x=1\) y \(x=5\).`,
      tex`En \(x=1\): por izquierda \(\lim_{x\to1^-}(2x+3)=5\) y \(h(1)=a+b\). Entonces \(a+b=5\).`,
      tex`En \(x=5\): \(h(5)=5a+b\) y por derecha \(\lim_{x\to5^+}(2x-5)=5\). Entonces \(5a+b=5\).`,
      tex`Restando la primera a la segunda: \(4a=0\Rightarrow a=0\). Luego \(b=5\).`,
      tex`Con esos valores, \(h(x)=5\) para \(1\le x\le5\): empalma con las dos ramas laterales.`,
    ]),
  },
};
