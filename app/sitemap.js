import { CANONICAL, abs } from '@/lib/site';

export const dynamic = 'force-static'; // requerido por output: 'export'

const TODAY = new Date().toISOString().slice(0, 10);

// Mismas URLs que el sitemap.xml actual.
export default function sitemap() {
  return [
    { url: abs('/'), lastModified: TODAY, priority: 1.0 },
    { url: abs(CANONICAL.funciones), lastModified: TODAY, priority: 0.7 },
    { url: abs(CANONICAL.trigonometria), lastModified: TODAY, priority: 0.7 },
    { url: abs(CANONICAL.polinomicas), lastModified: TODAY, priority: 0.7 },
    { url: abs(CANONICAL.limites), lastModified: TODAY, priority: 0.7 },
    { url: abs(CANONICAL.continuidad), lastModified: '2026-11-27', priority: 0.7 },
  ];
}
