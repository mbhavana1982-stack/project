export const SITE = {
  name: 'Psychic Veera',
  legalName: 'Psychic Veera',
  tagline: 'Astrology & Spiritual Guidance',
  phoneDisplay: '+44 7353 507733',
  phoneRaw: '+447353507733',
  whatsapp: '447353507733',
  whatsappUrl: 'https://wa.me/447353507733',
  telUrl: 'tel:+447353507733',
  // Editable placeholders — replace when ready:
  email: '[ADD LATER]',
  address: 'United Kingdom',
  siteUrl: 'https://psychicveera.co.uk',
} as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'Locations', to: '/locations' },
  { label: 'Client Reviews', to: '/reviews' },
  { label: 'Contact Us', to: '/contact' },
] as const;

export const UK_LOCATIONS = [
  'London',
  'Birmingham',
  'Liverpool',
  'Leeds',
  'Bristol',
  'Nottingham',
  'Leicester',
  'Brighton',
  'Manchester',
  'Central London',
  'Ilford',
  'Wembley',
  'Stratford',
  'Croydon',
  'Hounslow',
  'Harrow',
  'Ealing',
  'Southall',
  'Uxbridge',
  'Romford',
  'Barking',
  'East Ham',
  'Wembley Park',
  'Canary Wharf',
] as const;

export function waEnquiryLink(message: string): string {
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
