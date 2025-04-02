import { baseApi } from "../../api/baseApi";

export const townshipApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTownshipLists: builder.query({
      query: ({ per_page = 500, page_no = 1, keyword = "Amarapura" }) => ({
        url: `/work/township?lang=my&page_no=${page_no}&per_page=${per_page}&keyword=${keyword}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetTownshipListsQuery } = townshipApi;
