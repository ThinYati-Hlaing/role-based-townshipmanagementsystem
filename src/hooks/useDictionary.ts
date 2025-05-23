import { useGetDictioinaryListQuery } from "@/services/endpoints/dictionary.api";
import { useLangStore } from "./useLangStore";

export const useDictionary = () => {
  const lang = useLangStore((state) => state.lang);
  const { data, isLoading, error, refetch } = useGetDictioinaryListQuery();

  const entries = data
    ? Object.entries(data).map(([key, value]) => ({
        key,
        label: value[lang],
      }))
    : [];

  return { dictionaryList: entries, isLoading, error, refetch };
};
