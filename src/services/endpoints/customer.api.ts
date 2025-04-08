import { baseApi } from "../../api/baseApi";

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerLists: builder.query({
      query: (data) => ({
        url: `/work/township/all/customer`,
        method: "GET",
        params: data,
      }),
    }),
  }),
});

export const { useGetCustomerListsQuery } = customerApi;
