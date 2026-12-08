import { CANONICAL, abs } from '@/lib/site';

export const dynamic = 'force-static'; // requerido por output: 'export'

// Mismas URLs que el sitemap.xml actual. Actualizá lastModified al editar cada página.
export default function sitemap() {
  return [
    { url: abs('/'), lastModified: '2026-12-08', priority: 1.0 },
    { url: abs(CANONICAL.funciones), lastModified: '2026-12-08', priority: 0.7 },
    { url: abs(CANONICAL.trigonometria), lastModified: '2026-12-08', priority: 0.7 },
    { url: abs(CANONICAL.polinomicas), lastModified: '2026-12-08', priority: 0.7 },
    { url: abs(CANONICAL.limites), lastModified: '2026-12-08', priority: 0.7 },
    { url: abs(CANONICAL.continuidad), lastModified: '2026-11-27', priority: 0.7 },
  ];
}
