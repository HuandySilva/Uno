import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import AsyncStorage from "@react-native-async-storage/async-storage";

import pt from "./locales/pt.json";
import en from "./locales/en.json";

export const LANGUAGE_STORAGE_KEY = "@uno_language";
const SUPPORTED_LANGUAGES = ["pt", "en"];

export function normalizeLanguage(language) {
  const languageCode = language?.split("-")[0].toLowerCase();
  return SUPPORTED_LANGUAGES.includes(languageCode) ? languageCode : null;
}

export const i18nReady = (async () => {
  let savedLanguage = null;

  try {
    savedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch (error) {
    console.warn("Erro ao carregar o idioma salvo:", error);
  }

  const systemLanguage = Localization.getLocales()[0]?.languageCode;
  const initialLanguage =
    normalizeLanguage(savedLanguage) ?? normalizeLanguage(systemLanguage) ?? "pt";

  await i18n.use(initReactI18next).init({
    compatibilityJSON: "v3",
    lng: initialLanguage,
    fallbackLng: "pt",
    resources: {
      pt: { translation: pt },
      en: { translation: en },
    },
    react: {
      useSuspense: false,
    },
  });
})();

export default i18n;
