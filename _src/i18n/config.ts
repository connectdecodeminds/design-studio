import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import hi from './locales/hi.json';

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            hi: { translation: hi }
        },
        detection: {
            // Check localStorage for a prev user selection.
            // Omit 'navigator' so it won't default to the system's Hindi/other language on first load.
            order: ['localStorage', 'cookie'],
            caches: ['localStorage', 'cookie']
        },
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
