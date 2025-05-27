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
    getPrivacyPolicy: builder.query({
      query: () => ({
        url: `/page/privacy_policy`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetDictioinaryListQuery, useGetPrivacyPolicyQuery } =
  dictionaryApi;
