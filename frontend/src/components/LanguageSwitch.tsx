import type { Language } from '../hooks';

const LANGUAGES: [Language, string][] = [['en', 'English'], ['de', 'Deutsch']];

interface LanguageSwitchProps {
  value: Language;
  onChange: (language: Language) => void;
}

const LanguageSwitch = ({ value, onChange }: LanguageSwitchProps) => (
  <div role="group" aria-label="Language / Sprache" className="flex gap-6 font-semibold">
    {LANGUAGES.map(([language, name]) => (
      <button
        key={language}
        type="button"
        lang={language}
        aria-pressed={value === language}
        onClick={() => onChange(language)}
        className={`cut-link cursor-pointer py-1 ${value === language ? 'cut-link-active' : ''}`}
      >
        {name}
      </button>
    ))}
  </div>
);

export default LanguageSwitch;
