import { baseApi } from "../../api/baseApi";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProductLists: builder.query({
      query: ({ per_page = 500, page_no = 1 }) => ({
        url: `/product?per_page=${per_page}&page_number=${page_no}&lang=my`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetProductListsQuery } = productApi;
