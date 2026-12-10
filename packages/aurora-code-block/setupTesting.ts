import '@testing-library/jest-dom/vitest';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import config from '@plone/registry';
import installSettings from './config/settings';
import en from './locales/en/common.json';

i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  defaultNS: 'common',
  resources: { en: { common: en } },
  interpolation: { escapeValue: false },
});

// The languages of the Code block, as the add-on installs them.
config.set('settings', {});
installSettings(config);
