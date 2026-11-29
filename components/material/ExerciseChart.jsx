// components/material/ExerciseChart.jsx
'use client';

import { CHARTS } from '@/lib/material/charts';
import MathChart from './MathChart';
import SymmetryChart from './SymmetryChart';
import PiecewiseChart from './PiecewiseChart';
import { useCardOpened } from './ExerciseCard';

/** Puente servidor → cliente: recibe solo un `id` serializable y busca la función en el registro. */
export default function ExerciseChart({ id }) {
  const enabled = useCardOpened();
  const cfg = CHARTS[id];
  if (!cfg) return null;
  if (cfg.kind === 'symmetry') return <SymmetryChart {...cfg} enabled={enabled} />;
  if (cfg.kind === 'piecewise') return <PiecewiseChart {...cfg} enabled={enabled} />;
  return <MathChart {...cfg} enabled={enabled} />;
}
