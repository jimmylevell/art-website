import { Link } from 'react-router-dom';
import { ARTIST, HOME } from '../content';
import { useSettings } from '../hooks';
import { getImageUrl } from '../services/api';
import { COBALT, CORAL } from '../walls';
import Eye from './Eye';
import Frond from './Frond';
import Page from './Page';

function Home() {
  const { data: settings, failed } = useSettings();
  const heroUrl = getImageUrl(settings?.heroImage);
  const showEye = !heroUrl && (settings !== null || failed);

  return (
    <Page wall={CORAL}>
      <h1 className="sr-only">{ARTIST}</h1>

      {/* The space is reserved while loading, so nothing jumps */}
      <div className="flex h-[58vh] items-center justify-center overflow-hidden sm:h-[calc(100vh-7rem)]">
        {heroUrl && <img src={heroUrl} alt={`Painting by ${ARTIST}`} className="fade-in h-full w-full object-cover" />}
        {showEye && <div className="fade-in h-full w-full px-5 pb-8"><Eye /></div>}
      </div>

      <section className="bg-[#f3f5f8] text-[#15152e]">
        <figure className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
          <blockquote className="display text-[clamp(2.75rem,8vw,7.5rem)]">“{HOME.quote}”</blockquote>
          <figcaption className="mt-10 text-lg font-bold">{ARTIST} · Artistic philosophy</figcaption>
        </figure>
      </section>

      <section className="relative overflow-hidden" style={{ background: COBALT.wall, color: COBALT.ink }}>
        <Frond color={COBALT.paper} className="absolute -bottom-16 -right-10 h-[85%] rotate-12 max-md:hidden" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
          <p className="max-w-2xl text-2xl font-semibold leading-relaxed sm:text-3xl sm:leading-relaxed">{HOME.statement}</p>
          <Link to="/gallery" className="cut-button mt-10 bg-white text-[#2438c9]">See the artworks</Link>
        </div>
      </section>

      <section>
        <p className="display mx-auto max-w-7xl px-5 py-20 text-[clamp(2.75rem,9vw,8.5rem)] sm:px-8 lg:py-32">“{HOME.eyes}”</p>
      </section>
    </Page>
  );
}

export default Home;
