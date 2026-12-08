// Registro de gráficos del material. Las funciones viven en un módulo (referencias ESTABLES) y se
// consultan por id desde <ExerciseChart id="exp2" />: una función no puede cruzar de un Server
// Component (page.jsx) a un Client Component como prop, y referencias estables evitan que el
// useEffect de MathChart recree el gráfico en cada render.

const log = (base, v) => Math.log(v) / Math.log(base);
const exp = (base, x) => Math.pow(base, x);

// ---- Polinómicas: curva numérica (eje X lineal) + raíces + ordenada al origen + eje y = 0 ----
// Cada ventana [min, max] deja margen alrededor de las raíces y [yMin, yMax] recorta las colas
// (que crecen como x^n) para que los ceros, rebotes y cruces se vean bien.
const poly = (label, fn, zeros, min, max, yMin, yMax) => ({
  label, fn, zeros, min, max, yMin, yMax,
  yIntercept: true, xAxisLine: true, steps: 300, className: 'h-64',
});

// ---- Funciones por tramos (límites y continuidad) ----
// seg: un tramo [from, to] con su fórmula · pw: gráfico por tramos con puntos llenos/huecos y asíntotas.
const seg = (fn, from, to) => ({ fn, from, to });
const pw = (cfg) => ({ kind: 'piecewise', ...cfg });
const hole1 = (x) => (x * x - 1) / (x - 1);          // (x²−1)/(x−1): agujero en (1; 2)
const hole2 = (x) => (x * x - 4) / (x - 2);          // (x²−4)/(x−2): agujero en (2; 4)
const hole3 = (x) => (x * x - 9) / (x - 3);          // (x²−9)/(x−3): agujero en (3; 6)
const rat4 = (x) => (x + 1) / (x * x - 4);           // asíntotas x = ±2 e y = 0
const sq = (x) => x * x;

export const CHARTS = {
  // ---- Exponenciales (asíntota horizontal en `asymptote`) ----
  exp1:  { fn: (x) => exp(2, x), min: -3, max: 3, asymptote: 0 },
  exp2:  { fn: (x) => exp(2, x) - 8, min: -2, max: 5, asymptote: -8 },
  exp3:  { fn: (x) => exp(2, x) + 1, min: -3, max: 3, asymptote: 1 },
  exp4:  { fn: (x) => exp(3, x) - 9, min: -2, max: 4, asymptote: -9 },
  exp5:  { fn: (x) => exp(4, x) - 1, min: -2, max: 2, asymptote: -1 },
  exp6:  { fn: (x) => exp(3, x - 1) - 9, min: -1, max: 4, asymptote: -9 },
  exp7:  { fn: (x) => exp(2, x + 5) - 8, min: -7, max: 0, asymptote: -8 },
  exp8:  { fn: (x) => -exp(3, x + 2) + 5, min: -5, max: 0, asymptote: 5 },
  exp9:  { fn: (x) => -exp(2, x - 1) + 3, min: -2, max: 4, asymptote: 3 },
  exp10: { fn: (x) => -exp(4, x + 1) - 3, min: -3, max: 1, asymptote: -3 },
  exp11: { fn: (x) => exp(0.5, x - 3) - 1, min: 0, max: 6, asymptote: -1 },
  exp12: { fn: (x) => exp(0.5, x + 5) + 2, min: -8, max: 0, asymptote: 2 },
  exp13: { fn: (x) => -exp(1 / 3, x) - 4, min: -3, max: 3, asymptote: -4 },
  exp14: { fn: (x) => exp(1.5, x) - 2, min: -2, max: 4, asymptote: -2 },

  // ---- Logarítmicas (asíntota vertical: no se dibuja, igual que el original) ----
  log1: { fn: (x) => Math.log2(x), min: 0.1, max: 8, asymptoteType: 'v' },
  log2: { fn: (x) => Math.log2(x - 5) + 3, min: 5.1, max: 15, asymptoteType: 'v' },
  log3: { fn: (x) => log(3, x + 2), min: -1.9, max: 10, asymptoteType: 'v' },
  log4: { fn: (x) => log(1 / 3, x + 2), min: -1.9, max: 10, asymptoteType: 'v' },
  log5: { fn: (x) => Math.log2(5 - x), min: -5, max: 4.9, asymptoteType: 'v' },
  log6: { fn: (x) => log(0.5, 3 - x), min: -5, max: 2.9, asymptoteType: 'v' },
  log7: { fn: (x) => log(2 / 3, 4 - x) + 2, min: -5, max: 3.9, asymptoteType: 'v' },
  log8: { fn: (x) => log(4, x + 1) - 3, min: -0.9, max: 70, asymptoteType: 'v' },

  // ---- Polinómicas (mismos polinomios que lib/material/polinomicas-data.js) ----
  poly1:  poly('f(x)', (x) => -(x ** 4) + 9 * x ** 2 - 4 * x - 12, [-3, -1, 2], -4, 3, -30, 22),
  poly2:  poly('g(x)', (x) => x ** 5 - 2 * x ** 4 - 6 * x ** 3 + 4 * x ** 2 + 13 * x + 6, [-1, 2, 3], -2, 4, -22, 24),
  poly3:  poly('h(x)', (x) => x ** 5 + 7 * x ** 4 + 9 * x ** 3 - 27 * x ** 2 - 54 * x, [-3, 0, 2], -4, 3, -80, 40),
  poly4:  poly('i(x)', (x) => x ** 5 + x ** 4 - 6 * x ** 3, [-3, 0, 2], -4, 3, -20, 45),
  poly5:  poly('j(x)', (x) => 2 * x ** 3 - x ** 2 - 13 * x - 6, [-2, -0.5, 3], -3, 4, -32, 16),
  poly6:  poly('k(x)', (x) => x ** 6 + 7 * x ** 5 - 5 * x ** 4 - 75 * x ** 3, [-5, 0, 3], -6.5, 4.5, -600, 800),
  poly7:  poly('m(x)', (x) => 5 * x ** 3 - 5 * x ** 2, [0, 1], -0.8, 1.5, -7, 7),
  poly8:  poly('n(x)', (x) => x ** 3 - 3 * x ** 2 + 4, [-1, 2], -2, 3, -18, 8),
  poly9:  poly('o(x)', (x) => x ** 4 + 4 * x ** 3 - 4 * x ** 2 - 16 * x, [-4, -2, 0, 2], -5, 3, -20, 16),
  poly10: poly('p(x)', (x) => 2 * x ** 3 + 4 * x ** 2 - 6 * x, [-3, 0, 1], -4, 2, -10, 20),
  poly11: poly('q(x)', (x) => x ** 4 - 4 * x ** 2, [-2, 0, 2], -3, 3, -6, 12),
  poly12: poly('f(x)', (x) => -(x ** 4) - x ** 3 + 57 * x ** 2 + 5 * x - 700, [-7, -4, 5], -9, 7, -800, 300),
  poly13: poly('g(x)', (x) => 3 * x ** 2 * (x + 5) ** 4 * (x - 3), [-5, 0, 3], -6.5, 3.6, -36000, 15000),

  // ---- Inversas: f, f⁻¹ y la recta y = x ----
  inv1: {
    kind: 'symmetry',
    f: (x) => exp(2, x - 3) - 5,
    inverse: (x) => Math.log2(x + 5) + 3,
    min: -4.8, max: 8, yMin: -6, yMax: 10,
    labels: { f: 'f(x) = 2^(x-3) - 5', inverse: 'f⁻¹(x) = log₂(x+5) + 3' },
  },
  inv2: {
    kind: 'symmetry',
    f: (x) => exp(1 / 3, x + 2) - 4,
    inverse: (x) => log(1 / 3, x + 4) - 2,
    min: -3.9, max: 6, yMin: -6, yMax: 6,
    labels: { f: 'f(x) = (1/3)^(x+2) - 4', inverse: 'f⁻¹(x) = log_{1/3}(x+4) - 2' },
  },

    inv3: {
    kind: 'symmetry',
    f: (x) => Math.log2(x + 5),
    inverse: (x) => exp(2, x) - 5,
    min: -5.5, max: 5.5, yMin: -6, yMax: 6, step: 0.05,
    labels: { f: 'f(x) = log₂(x+5)', inverse: 'f⁻¹(x) = 2^x - 5' },
  },
  inv4: {
    kind: 'symmetry',
    f: (x) => exp(3, x + 1) - 9,
    inverse: (x) => log(3, x + 9) - 1,
    min: -9.5, max: 3.5, yMin: -10, yMax: 4, step: 0.05,
    labels: { f: 'f(x) = 3^(x+1) - 9', inverse: 'f⁻¹(x) = log₃(x+9) - 1' },
  },

  // ================= Límites y continuidad (teoría y ejercicios) =================
  limHole: pw({ label: 'f(x)', min: -3, max: 4, yMin: -2, yMax: 5, stepX: 1, stepY: 1,
    pieces: [seg(hole1, -3, 1), seg(hole1, 1, 4)], points: [[1, 2, 'open']] }),
  limJump: pw({ label: 'f(x)', min: -2, max: 5, yMin: -3, yMax: 4, stepX: 1, stepY: 1,
    pieces: [seg((x) => x + 1, -2, 2), seg((x) => x - 3, 2, 5)], points: [[2, 3, 'open'], [2, -1, 'closed']] }),
  limVert: pw({ label: 'f(x)', min: -1, max: 7, yMin: -4, yMax: 4, stepX: 1, stepY: 1,
    pieces: [seg((x) => 1 / (x - 3), -1, 3), seg((x) => 1 / (x - 3), 3, 7)], vlines: [3] }),
  // Ejercicio 1: gráfico de g (se lee en el enunciado)
  limEj1: pw({ label: 'g(x)', min: -5, max: 8, yMin: -4, yMax: 6, stepX: 1, stepY: 1,
    pieces: [seg((x) => x + 2, -5, 1), seg((x) => 1 / (3 - x), 1, 3), seg((x) => -1 / (x - 3), 3, 8)],
    points: [[-2, 3, 'closed'], [-2, 0, 'open'], [1, 3, 'open'], [1, 0.5, 'closed']], vlines: [3] }),
  limEj4f: pw({ label: 'f(x)', min: -6, max: 6, yMin: -4, yMax: 4, stepX: 1, stepY: 1,
    pieces: [seg(rat4, -6, -2), seg(rat4, -2, 2), seg(rat4, 2, 6)], vlines: [-2, 2], hlines: [0] }),
  limEj4g: pw({ label: 'g(x)', min: -2, max: 7, yMin: -1, yMax: 11, stepX: 1, stepY: 1,
    pieces: [seg(hole3, -2, 3), seg(hole3, 3, 7)], points: [[3, 6, 'open']] }),
  limEj5a: pw({ label: 'f(x)', min: -2, max: 4, yMin: -2, yMax: 10, stepX: 1,
    pieces: [seg((x) => sq(x) - 1, -2, 2), seg((x) => 3 * x - 3, 2, 4)], points: [[2, 3, 'closed']] }),
  limEj5b: pw({ label: 'h(x)', min: -1, max: 5, yMin: -2, yMax: 8, stepX: 1, stepY: 1,
    pieces: [seg(hole2, -1, 2), seg(hole2, 2, 5)], points: [[2, 4, 'open']] }),
  limEj6: pw({ label: 'f(x) con k = 2', min: -2, max: 5, yMin: -4, yMax: 24, stepX: 1,
    pieces: [seg((x) => 2 * x + 1, -2, 3), seg((x) => sq(x) - 2, 3, 5)], points: [[3, 7, 'closed']] }),

  // ---- Evaluación · Tema 3 ----
  // Punto 1: continua en x = −1 (el vértice de la parábola coincide con el empalme (−1; −4)).
  limEj7: pw({ label: 'f(x)', min: -5, max: 3, yMin: -6, yMax: 10, stepX: 1,
    pieces: [seg((x) => sq(x) + 2 * x - 3, -5, -1), seg((x) => 2 * x - 2, -1, 3)], points: [[-1, -4, 'closed']] }),
  // Punto 2: ejemplo válido. Dom = [−3; 5], ceros en −1 y 3, C⁻ = (−1; 3), salto en x = 1 con lim⁺ = −3.
  limEj8: pw({ label: 'f(x)', min: -4, max: 6, yMin: -4, yMax: 4, stepX: 1, stepY: 1,
    pieces: [seg((x) => -x - 1, -3, 1), seg((x) => 1.5 * x - 4.5, 1, 5)],
    points: [[-3, 2, 'closed'], [-1, 0, 'closed'], [1, -2, 'closed'], [1, -3, 'open'], [3, 0, 'closed'], [5, 3, 'closed']] }),
  // Punto 3: gráfico de g corregido (parábola exacta −(x+2)² + 4: vértice (−2; 4), raíz (−4; 0), extremo abierto (−1; 3)).
  limEj9: pw({ label: 'g(x)', min: -6, max: 8, yMin: -4, yMax: 6, stepX: 1, stepY: 1,
    pieces: [seg((x) => -sq(x + 2) + 4, -6, -1), seg((x) => -x, -1, 1), seg((x) => x - 2, 1, 5), seg((x) => -3 * x + 18, 5, 8)],
    points: [[-1, 3, 'open'], [-1, 1, 'closed'], [1, -1, 'open'], [1, 2, 'closed'], [5, 3, 'closed']] }),

  // ================= Guía de continuidad: ejercicio 1 (estudiar y graficar) =================
  cont1: pw({ label: 'f(x)', min: -1, max: 5, yMin: -2, yMax: 9, stepX: 1,
    pieces: [seg((x) => x, -1, 2), seg((x) => 2 * x - 2, 2, 5)], points: [[2, 2, 'closed']] }),
  cont2: pw({ label: 'h(x)', min: -2, max: 5, yMin: -5, yMax: 7, stepX: 1,
    pieces: [seg((x) => x - 2, -2, 2), seg((x) => x + 1, 2, 5)], points: [[2, 0, 'closed'], [2, 3, 'open']] }),
  cont3: pw({ label: 'p(x)', min: -1, max: 5, yMin: -1, yMax: 7, stepX: 1, stepY: 1,
    pieces: [seg(sq, -1, 2), seg((x) => -x + 6, 2, 5)], points: [[2, 4, 'open'], [2, 5, 'closed']] }),
  cont4: pw({ label: 'q(x)', min: -3, max: 3.3, yMin: -1, yMax: 12, stepX: 1,
    pieces: [seg((x) => 0.5 * sq(x), -3, 2), seg((x) => sq(x) + 1, 2, 3.3)], points: [[2, 2, 'closed'], [2, 5, 'open']] }),
  cont5: pw({ label: 'j(x)', min: -2, max: 4, yMin: -6, yMax: 4, stepX: 1, stepY: 1,
    pieces: [seg((x) => 2 * x - 1, -2, 1), seg((x) => x - 1, 1, 4)], points: [[1, 1, 'closed'], [1, 0, 'open']] }),
  // cont6 (w) es idéntica a cont5 (j): se reutiliza en la guía.
  cont7: pw({ label: 'p(x)', min: -3, max: 4, yMin: -3, yMax: 9, stepX: 1,
    pieces: [seg((x) => sq(x) - 1, -3, -1), seg((x) => x + 1, -1, 2), seg((x) => -2 * x + 7, 2, 4)],
    points: [[-1, 0, 'closed'], [2, 3, 'closed']] }),
  cont8: pw({ label: 'g(x)', min: -3, max: 3, yMin: -2, yMax: 9, stepX: 1,
    pieces: [seg((x) => sq(x) - 1, -3, 1), seg((x) => sq(x) - 1, 1, 3)], points: [[1, 0, 'open'], [1, 3, 'closed']] }),
  cont9: pw({ label: 'r(x)', min: -4, max: 4, yMin: -6, yMax: 8, stepX: 1, stepY: 1,
    pieces: [seg((x) => 2 / (x - 1), -4, 1), seg((x) => 2 * x - 1, 1, 4)], points: [[1, 1, 'closed']], vlines: [1] }),

  // ================= Guía de continuidad: ejercicio 2 (con los valores de a y b hallados) =================
  cont10: pw({ label: 'g(x) con a = 4/3', min: -2, max: 5, yMin: -2, yMax: 14, stepX: 1,
    pieces: [seg((x) => sq(x) - 1, -2, 3), seg((x) => (8 / 3) * x, 3, 5)], points: [[3, 8, 'closed']] }),
  cont11: pw({ label: 'p(x) con b = −1/2', min: -5, max: 4, yMin: -9, yMax: 3, stepX: 1,
    pieces: [seg((x) => x, -5, -2), seg((x) => -0.5 * sq(x), -2, 4)], points: [[-2, -2, 'closed']] }),
  cont12: pw({ label: 'z(x) con a = 5/2, b = −1/2', min: -3, max: 3, yMin: -3, yMax: 4, stepX: 1, stepY: 1,
    pieces: [seg(() => -2, -3, -1), seg((x) => 2.5 * x + 0.5, -1, 1), seg(() => 3, 1, 3)],
    points: [[-1, -2, 'closed'], [1, 3, 'closed']] }),
  cont13: pw({ label: 'f(x) con a = 10/3, b = −5/3', min: -2, max: 2.5, yMin: -6, yMax: 16, stepX: 1,
    pieces: [seg((x) => (10 * x + 5) / 3, -2, 1), seg((x) => (20 * x - 5) / 3, 1, 2.5)], points: [[1, 5, 'closed']] }),
  cont14: pw({ label: 'h(x) con a = 0, b = 5', min: -2, max: 7, yMin: -2, yMax: 10, stepX: 1,
    pieces: [seg((x) => 2 * x + 3, -2, 1), seg(() => 5, 1, 5), seg((x) => 2 * x - 5, 5, 7)],
    points: [[1, 5, 'closed'], [5, 5, 'closed']] }),
};
