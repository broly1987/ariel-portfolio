/** Datos de contacto y perfil, centralizados en un solo lugar. */
export const profile = {
  name: 'Ariel Camilo Tavarez',
  shortName: 'Ariel Camilo',
  initials: 'AC',
  emailPrimary: 'tecnicocamilo@gmail.com',
  emailWork: 'arielcamilotrabajo@gmail.com',
  twitterHandle: '@CamiloTavarez',
  twitterUrl: 'https://x.com/CamiloTavarez',
  /** Formato internacional sin + ni guiones, como lo pide wa.me */
  whatsapp: '5978146391',
  whatsappDisplay: '+597 814 6391',
  location: 'Paramaribo, Suriname',
  photo: '/retrato/ariel.webp',
  siteUrl: 'https://arielcamilo.dev',
} as const;

export const whatsappUrl = (text: string) =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;
