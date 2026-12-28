import { ARTIST, BIOGRAPHY } from '../content';
import { useLanguage, useSettings } from '../hooks';
import { getImageUrl } from '../services/api';
import { YOLK } from '../walls';
import Frond from './Frond';
import LanguageSwitch from './LanguageSwitch';
import Page from './Page';

const Biography = () => {
  const [language, setLanguage] = useLanguage();
  const { data: settings } = useSettings();
  const portraitUrl = getImageUrl(settings?.portrait);
  const { title, facts, text } = BIOGRAPHY[language];

  return (
    <Page title={title} wall={YOLK}>
      <article lang={language} className="mx-auto w-full max-w-7xl px-5 pb-24 pt-4 sm:px-8">
        <LanguageSwitch value={language} onChange={setLanguage} />
        <h1 className="mt-10 text-2xl font-bold">{title}</h1>
        <p className="display mt-4 text-[clamp(3rem,10vw,8.5rem)]">{ARTIST}</p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-8">
            {portraitUrl ? (
              <img src={portraitUrl} alt={ARTIST} className="framed" />
            ) : (
              <div className="w-3/5 -rotate-2 bg-[#2438c9] p-8 max-lg:hidden" aria-hidden="true">
                <Frond color="#ff9ecb" className="w-full" />
              </div>
            )}
            <dl className="mt-10 space-y-5">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="font-extrabold">{label}</dt>
                  <dd className="mt-1 text-lg">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="max-w-[65ch] space-y-6 text-lg leading-relaxed">
            {text.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'text-2xl font-semibold leading-snug' : ''}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </Page>
  );
};

export default Biography;
