import type { Dict } from './uk';
export const en: Dict = {
  title: 'VASH BARBER CLUB — barbershop',
  description: 'Men’s haircuts, shaves and beard care. A demo barbershop website.',
  nav: { about: 'About', services: 'Services', team: 'Team', gallery: 'Work', reviews: 'Reviews', contacts: 'Contacts' },
  book: 'Book', menu: 'Menu', close: 'Close', prev: 'Previous photo', next: 'Next photo', language: 'Language', skip: 'Skip to content',
  hero: { title: 'A cut that keeps its shape', text: 'A men’s club where the barber listens first and picks up the scissors second.', alt: 'Barber at work' },
  about: { title: 'Craft without rush',
    story: 'In our demo story, VASH began in 2019 with two chairs and one rule: every guest gets a full slot.',
    philosophy: 'We cut so the shape still looks good three weeks later and takes five minutes to style at home.',
    points: ['A consultation before every cut', 'Sterile tools for every guest', 'Coffee or tea while you wait'], alt: 'Barbershop interior' },
  services: { title: 'Services and prices', min: 'min', cur: 'UAH', groups: ['Haircuts', 'Beard and shave', 'Combos', 'Care'] },
  team: { title: 'Barbers', any: 'Any barber' },
  gallery: { title: 'Our work', open: 'Enlarge', all: 'All', cats: ['Fade', 'Classic', 'Crop', 'Beard', 'Interior'], demo: 'Demo photos, not the work of our barbers.' },
  reviews: { leave: 'Leave a review', soon: 'The review link hasn’t been set up yet.', tag: 'Demo review', title: 'Reviews', note: 'Demo reviews: all names and texts are fictional.',
    items: [['Came in before an interview. Neat and precise, just as asked.', 'Oleh'], ['My first razor shave. Now I see why it takes an hour.', 'Ihor'], ['Three weeks on and the fade still holds.', 'Taras']] },
  form: { title: 'Online booking', note: 'WhatsApp opens with your request filled in. We confirm the time with you, as availability isn’t checked here.', hello: 'Hi! I’d like to book a visit.', no: 'WhatsApp isn’t set up yet, so your request wasn’t sent.',
    service: 'Service', master: 'Barber', date: 'Date', time: 'Time', name: 'Name', phone: 'Phone', choose: 'Choose', submit: 'Send via WhatsApp',
    errors: { service: 'Choose a service', date: 'Choose today or a later date', time: 'Choose an available time', name: 'Enter your name (at least 2 letters)', phone: 'Enter a number with 10 to 15 digits' },
    fix: 'Please fix the marked fields.', ok: 'WhatsApp is open. Send the message and wait for confirmation.' },
  contacts: { title: 'Contacts', call: 'Call us', route: 'Get directions', off: 'This contact hasn’t been set up yet.', demo: 'Demo contact details', up: 'Back to top' }
};
