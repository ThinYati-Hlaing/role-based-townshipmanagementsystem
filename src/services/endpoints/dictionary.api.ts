import { baseApi } from "../../api/baseApi";
import { dictionary } from "@/types/dictionary";

export const dictionaryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDictioinaryList: builder.query<dictionary, void>({
      query: () => ({
        url: `/dictionary`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetDictioinaryListQuery } = dictionaryApi;
