import { VISION } from '../content';
import { useLanguage } from '../hooks';
import { PLUM } from '../walls';
import Frond from './Frond';
import LanguageSwitch from './LanguageSwitch';
import Page from './Page';

const Vision = () => {
  const [language, setLanguage] = useLanguage();
  const { title, quote, text } = VISION[language];

  return (
    <Page title={title} wall={PLUM}>
      <article lang={language}>
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-4 sm:px-8 lg:pb-28">
          <LanguageSwitch value={language} onChange={setLanguage} />
          <blockquote className="display mt-12 text-[clamp(2.5rem,8vw,7rem)] leading-[0.98]">{quote}</blockquote>
        </div>

        <div className="relative overflow-hidden bg-[#f3f5f8] text-[#15152e]">
          <Frond color="#ff6a4d" className="absolute -bottom-24 -right-16 h-[36rem] rotate-12 max-lg:hidden" />
          <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_2.4fr]">
            <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
            <div className="max-w-[65ch] space-y-6 text-lg leading-relaxed">
              {text.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 || index === text.length - 1 ? 'text-2xl font-semibold leading-snug' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Page>
  );
};

export default Vision;
