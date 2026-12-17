import Header from './components/Header';
import { About, Hero } from './sections/Intro';
import { Services, Team } from './sections/Offer';
import Gallery from './sections/Gallery';
import Booking from './sections/Booking';
import { Contacts, Footer, Reviews } from './sections/Outro';
import { useLang } from './i18n';
export default function App() {
  const { t } = useLang();
  return <div id="top">
    <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:z-30 focus:bg-gold focus:p-3 focus:text-ink">{t.skip}</a>
    <Header />
    <main><Hero /><About /><Services /><Team /><Gallery /><Reviews /><Booking /><Contacts /></main>
    <Footer />
  </div>;
}
