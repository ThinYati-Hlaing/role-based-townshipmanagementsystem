import { baseApi } from "../../api/baseApi";

const townshipApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTownships: builder.query<TownshipResType, any>({
      query: ({ keyword = "", per_page = 500, page_no = 1, lang = "en" }) => ({
        url: `/work/township?lang=${lang}&page_no=${page_no}&per_page=${per_page}&keyword=${keyword}`,
        method: "GET",
      }),
    }),
    getState: builder.query<StateResType, any>({
      query: ({ lang = "en" }) => ({
        url: `/work/state?lang=${lang}`,
        method: "GET",
      }),
    }),
    getTownshipsDetail: builder.query<TownshipDetailType, any>({
      query: ({ id, lang }) => ({
        url: `/work/township/${id}?lang=${lang}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetTownshipsQuery,
  useGetStateQuery,
  useLazyGetTownshipsQuery,
  useLazyGetStateQuery,
  useGetTownshipsDetailQuery,
} = townshipApi;
