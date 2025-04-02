import { baseApi } from "../../api/baseApi";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProductLists: builder.query({
      query: (data) => ({
        url: `/product`,
        method: "GET",
        param: data,
      }),
    }),
  }),
});

export const { useGetProductListsQuery } = productApi;
