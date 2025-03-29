import { baseApi } from "../../api/baseApi";

export const articleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getArticleLists: builder.query({
      query: ({ per_page = 10, page_no = 1 }) => ({
        url: `/article?per_page=${per_page}&page_no=${page_no}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetArticleListsQuery } = articleApi;
