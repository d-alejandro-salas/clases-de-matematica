// components/material/PiecewiseChart.jsx
'use client';

import { useEffect, useRef } from 'react';
import { Chart } from '@/lib/material/chartjs';

const BLUE = '#2563eb';
const RED = '#ef4444';
const GRAY = '#94a3b8';
const NEAR = [0.1, 0.03, 0.01, 0.003, 0.001]; // muestras extra pegadas a los bordes (para ver las asíntotas)

/** Muestrea un tramo [from, to]; lo que no es finito (±∞, NaN) queda como hueco (null). */
function samplePiece({ fn, from, to }) {
  const span = to - from;
  const n = Math.max(8, Math.ceil(span * 40));
  const xs = new Set();
  for (let i = 0; i <= n; i++) xs.add(from + (i * span) / n);
  NEAR.forEach((d) => {
    if (d < span / 2) { xs.add(from + d); xs.add(to - d); }
  });
  return [...xs].sort((a, b) => a - b).map((x) => {
    const y = fn(x);
    return { x, y: Number.isFinite(y) ? y : null };
  });
}

/**
 * Función definida por tramos, con puntos llenos (pertenecen) y huecos (no pertenecen),
 * asíntotas verticales/horizontales y ejes. Cada tramo se dibuja por separado: nunca se unen los saltos.
 *  pieces: [{ fn, from, to }]    points: [[x, y, 'closed' | 'open']]    vlines: [x]    hlines: [y]
 * Pasar referencias estables (módulo), igual que en MathChart.
 */
export default function PiecewiseChart({
  pieces, points = [], vlines = [], hlines = [],
  min, max, yMin, yMax, stepX, stepY,
  axes = true, label = 'f(x)', enabled = true, className = 'h-72',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled || !canvasRef.current) return;

    const line = (name, data, color, extra = {}) => ({
      label: name, data, borderColor: color, borderWidth: 2, pointRadius: 0, tension: 0, ...extra,
    });
    const dot = (name, pts, fill) => ({
      label: name, data: pts.map(([x, y]) => ({ x, y })), showLine: false,
      pointRadius: 5.5, pointHoverRadius: 7, borderWidth: 2, borderColor: BLUE, pointBackgroundColor: fill,
    });

    const datasets = [];
    if (axes) {
      datasets.push(line('', [{ x: min, y: 0 }, { x: max, y: 0 }], GRAY, { borderWidth: 1 }));
      datasets.push(line('', [{ x: 0, y: yMin }, { x: 0, y: yMax }], GRAY, { borderWidth: 1 }));
    }
    pieces.forEach((piece, i) => datasets.push(line(i === 0 ? label : '', samplePiece(piece), BLUE)));

    const closed = points.filter((p) => p[2] === 'closed');
    const open = points.filter((p) => p[2] === 'open');
    if (closed.length) datasets.push(dot('Punto de la función', closed, BLUE));
    if (open.length) datasets.push(dot('Hueco (no pertenece)', open, '#ffffff'));

    const asym = { borderColor: RED, borderWidth: 1.5, borderDash: [6, 5] };
    vlines.forEach((x, i) => datasets.push(line(i === 0 ? 'Asíntota vertical' : '', [{ x, y: yMin }, { x, y: yMax }], RED, asym)));
    hlines.forEach((y, i) => datasets.push(line(i === 0 ? 'Asíntota horizontal' : '', [{ x: min, y }, { x: max, y }], RED, asym)));

    const axis = (lo, hi, step) => ({
      type: 'linear', min: lo, max: hi,
      ticks: { font: { size: 9 }, ...(step ? { stepSize: step } : { maxTicksLimit: 10 }) },
    });

    const chartInstance = new Chart(canvasRef.current, {
      type: 'line',
      data: { datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { labels: { boxWidth: 12, font: { size: 10 }, filter: (item) => !!item.text } }, // oculta los tramos sin nombre
          tooltip: { enabled: false },
        },
        scales: { x: axis(min, max, stepX), y: axis(yMin, yMax, stepY) },
      },
    });

    // Cleanup: evita "Canvas is already in use" con StrictMode.
    return () => chartInstance.destroy();
  }, [enabled, pieces, points, vlines, hlines, min, max, yMin, yMax, stepX, stepY, axes, label]);

  return (
    <div className={`relative mt-3 ${className}`}>
      <canvas ref={canvasRef} role="img" aria-label={`Gráfica de ${label}`} />
    </div>
  );
}
