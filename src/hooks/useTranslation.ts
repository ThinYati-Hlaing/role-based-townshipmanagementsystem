import en from "../messages/en.json";
import my from "../messages/my.json";
import { useLangStore } from "./useLangStore";

// const translationsMap = {
//   en,
//   my,
//   // add more here
// };

const translationsMap: Record<string, Record<string, string>> = {
  en,
  my,
};

const useTranslation = () => {
  const { lang } = useLangStore();
  const translations = translationsMap[lang] || {};

  const t = (key: string): string => {
    return translations[key] || key;
  };

  return { t };
};

export default useTranslation;
