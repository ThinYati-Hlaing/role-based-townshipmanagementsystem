import { baseApi } from "../../api/baseApi";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProductLists: builder.query({
      query: ({
        per_page = 500,
        page_no = 1,
        category_id = 1,
        keyword = "မြေသြဇာ",
      }) => ({
        url: `/product?category_id=${category_id}&lang=my&page_no=${page_no}&keyword=${keyword}&per_page=${per_page}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetProductListsQuery } = productApi;
