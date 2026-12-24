import { createContext, useContext } from 'react';
import {
  TRANSLATIONS,
  type Language,
  type TranslationDictionary,
} from './translations';

export interface LanguageContextValue {
  lang: Language;
  dir: 'ltr' | 'rtl';
  t: TranslationDictionary;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  dir: 'ltr',
  t: TRANSLATIONS.en,
  toggleLanguage: () => {},
  setLanguage: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}
