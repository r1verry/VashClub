// Усі дані барбершопу. Порожній рядок = ще не налаштовано.
export const site = {
  demo: true, // false прибирає позначку «демо» біля контактів
  shortName: 'VASH', nameRest: 'BARBER CLUB',
  phone: '',      // напр. '+380671234567'
  whatsapp: '',   // лише цифри з кодом країни
  reviewsUrl: '', // Google Reviews тощо
  mapQuery: '',   // справжня адреса для карти й маршруту
  address: { uk: 'м. Київ, вул. Прикладна, 1 (демоадреса)', en: '1 Sample Street, Kyiv (demo address)' },
  hours: { uk: 'Щодня 10:00–21:00', en: 'Daily 10:00–21:00' },
  socials: [{ label: 'Instagram', url: '' }, { label: 'Facebook', url: '' }, { label: 'TikTok', url: '' }],
};
const s = (group: number, min: number, price: number, uk: string, en: string) => ({ group, min, price, name: { uk, en } });
// group: 0 стрижки, 1 борода, 2 комплекси, 3 догляд
export const services = [
  s(0, 45, 600, 'Класична стрижка', 'Classic cut'), s(0, 60, 700, 'Фейд', 'Fade'), s(0, 30, 400, 'Стрижка машинкою', 'Clipper cut'),
  s(1, 30, 400, 'Оформлення бороди', 'Beard shaping'), s(1, 60, 700, 'Королівське гоління', 'Royal shave'),
  s(2, 75, 1000, 'Стрижка і борода', 'Cut and beard'), s(2, 120, 1600, 'Повний ритуал', 'Full ritual'),
  s(3, 30, 450, 'Камуфляж сивини', 'Grey blending'), s(3, 40, 550, 'Догляд за обличчям', 'Facial care'),
];
// Фото: ID з Unsplash або файл із public/, напр. 'images/andrii.jpg'
export const img = (id: string, w: number) => id.includes('.') ? import.meta.env.BASE_URL + id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const hero = '1503951914875-452162b0f3f1';
export const interior = '1585747860715-2ba37e788b70';
export const process = '1599351431202-1e0f0137899a';
export const barbers = [
  { photo: '1500648767791-00dcc994a43e', name: { uk: 'Андрій', en: 'Andrii' }, role: { uk: 'Класичні стрижки', en: 'Classic cuts' }, text: { uk: 'Любить чіткий проділ і спокійну розмову.', en: 'Likes a clean parting and a quiet chat.' } },
  { photo: '1506794778202-cad84cf45f1d', name: { uk: 'Максим', en: 'Maksym' }, role: { uk: 'Фейди й текстура', en: 'Fades and texture' }, text: { uk: 'Покаже, як повторити укладку вдома.', en: 'Will show you how to style it at home.' } },
  { photo: '1507003211169-0a1dd7228f2d', name: { uk: 'Данило', en: 'Danylo' }, role: { uk: 'Борода та гоління', en: 'Beards and shaves' }, text: { uk: 'Гоління небезпечною бритвою з гарячими рушниками.', en: 'Straight-razor shaves with hot towels.' } },
];
// cat: 0 Fade, 1 Classic, 2 Crop, 3 борода, 4 інтер’єр
export const works = [
  { cat: 0, photo: '1605497788044-5a32c7078486' }, { cat: 1, photo: '1622286342621-4bd786c2447c' },
  { cat: 2, photo: '1521119989659-a83eee488004' }, { cat: 3, photo: '1621605815971-fbc98d665033' },
  { cat: 4, photo: interior }, { cat: 4, photo: hero },
];
