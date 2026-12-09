import { buildMetadata } from '@/lib/seo';
import { EMAIL, GITHUB, LINKEDIN, PHONE, abs } from '@/lib/site';
import { FAQ as FAQ_ITEMS, PRECIOS, fmt } from '@/lib/data';
import JsonLd from '@/components/JsonLd';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Method from '@/components/Method';
import Pricing from '@/components/Pricing';
import MaterialList from '@/components/MaterialList';
import Zones from '@/components/Zones';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';

const DESCRIPTION =
  'Profesor particular de Matemática en Palermo, Barrio Norte y Recoleta. Secundaria, CBC y universidad. Clases a domicilio u online. Consultá por WhatsApp.';

export const metadata = buildMetadata({
  title: 'Clases Particulares de Matemática en Palermo | Barrio Norte',
  description: DESCRIPTION,
  path: '/',
  ogTitle: 'Clases Particulares de Matemática en Palermo y Barrio Norte',
  ogDescription:
    'Profesor particular en Palermo, Barrio Norte, Recoleta y alrededores: todos los niveles, a domicilio u online. Consultá por WhatsApp.',
});

const { duraciones, filas, moneda } = PRECIOS;
const todos = filas.flatMap((f) => f.precios);

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'EducationalOrganization'],
  name: 'Clases particulares de Matemática y Lógica en Palermo',
  url: abs('/'),
  image: abs('/og-image.jpg'),
  description: DESCRIPTION,
  telephone: `+${PHONE}`,
  email: EMAIL,
  sameAs: [LINKEDIN, GITHUB],
  priceRange: `${fmt(Math.min(...todos))} - ${fmt(Math.max(...todos))}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Palermo',
    addressRegion: 'Ciudad Autónoma de Buenos Aires',
    addressCountry: 'AR',
  },
  areaServed: [
    'Palermo',
    'Palermo Soho',
    'Palermo Hollywood',
    'Las Cañitas',
    'Barrio Norte',
    'Recoleta',
    'Belgrano',
    'Villa Crespo',
    'Colegiales',
  ],
  makesOffer: duraciones.map((d, i) => ({
    '@type': 'Offer',
    name: `Clase de Matemática de ${d} minutos`,
    price: filas[0].precios[i],
    priceCurrency: moneda,
  })),
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};
export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={faqJsonLd} />
      <main id="inicio">
        <Hero />
        <Services />
        <About />
        <Method />
        <Pricing />
        <MaterialList />
        <Zones />
        <FAQ />
        <Contact />
      </main>
    </>
  );
}
