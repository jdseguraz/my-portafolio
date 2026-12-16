/**
 * Certificates shown on the home page, newest first. Images live in public/certificates/.
 * To add one: export the diploma as a JPG (1600px wide), drop it in public/certificates/
 * and add an entry here. `issuer` must have a logo in ISSUERS.
 */
export type Certificate = {
  slug: string;
  title: string;
  issuer: keyof typeof ISSUERS;
  /** ISO date the course was approved. */
  date: string;
  hours: number;
  image: string;
};

export const ISSUERS = {
  platzi: {
    name: 'Platzi',
    logo: '/certificates/platzi-logo.png',
    profileUrl: 'https://platzi.com/@jdsegurazabala/',
  },
} as const;

export const certificates: Certificate[] = [
  { slug: 'platzi-mundo-startups', title: 'Introducción al Mundo de las Startups', issuer: 'platzi', date: '2026-10-14', hours: 7, image: '/certificates/platzi-mundo-startups.jpg' },
  { slug: 'platzi-management-tecnologia', title: 'Management en Tecnología', issuer: 'platzi', date: '2026-10-07', hours: 13, image: '/certificates/platzi-management-tecnologia.jpg' },
  { slug: 'platzi-ingenieria-software', title: 'Fundamentos de Ingeniería de Software', issuer: 'platzi', date: '2026-09-23', hours: 14, image: '/certificates/platzi-ingenieria-software.jpg' },
  { slug: 'platzi-ser-ceo', title: 'Curso para Ser CEO', issuer: 'platzi', date: '2026-09-10', hours: 13, image: '/certificates/platzi-ser-ceo.jpg' },
  { slug: 'platzi-tecnologia-gerentes', title: 'Tecnología para Gerentes y Directores', issuer: 'platzi', date: '2026-09-03', hours: 15, image: '/certificates/platzi-tecnologia-gerentes.jpg' },
  { slug: 'platzi-reactjs', title: 'React.js', issuer: 'platzi', date: '2025-03-05', hours: 19, image: '/certificates/platzi-reactjs.jpg' },
  { slug: 'platzi-flutter', title: 'Flutter', issuer: 'platzi', date: '2025-02-11', hours: 18, image: '/certificates/platzi-flutter.jpg' },
];
