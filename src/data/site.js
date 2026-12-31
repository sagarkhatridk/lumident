// Every brand-level fact lives here. LUMIDENT is fictional, and so is everything below.
// The phone numbers come from the range Ofcom reserves for drama, so they reach nobody.
export const site = {
  name: 'LUMIDENT',
  descriptor: 'Premium Dental Studio',
  tagline: 'A more thoughtful approach to modern dentistry.',
  url: 'https://lumident.actoelevate.com',
  demo: true, // while true, forms never submit and WhatsApp never opens a chat
  email: 'hello@lumident.example',
  phone: { label: '020 7946 0182', href: 'tel:+442079460182' },
  whatsapp: { number: '447700900182', label: '07700 900182' },
  address: ['LUMIDENT', '14 Lantern Row', 'Northlight Quarter', 'Sampleton SA0 0PL'],
}

export const hours = [
  { day: 'Monday', open: '08:30', close: '18:00' },
  { day: 'Tuesday', open: '08:30', close: '18:00' },
  { day: 'Wednesday', open: '10:00', close: '20:00' },
  { day: 'Thursday', open: '08:30', close: '18:00' },
  { day: 'Friday', open: '08:30', close: '16:30' },
  { day: 'Saturday', open: '09:00', close: '13:00' },
  { day: 'Sunday', open: null, close: null },
]

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/our-dentists', label: 'Our Dentists' },
  { to: '/smile-gallery', label: 'Smile Gallery' },
  { to: '/patient-experience', label: 'Patient Experience' },
  { to: '/about', label: 'About' },
]
