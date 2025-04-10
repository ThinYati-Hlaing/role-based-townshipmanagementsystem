import { baseApi } from "../../api/baseApi";

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerLists: builder.query({
      query: (data) => ({
        url: `/work/township/${data?.township_id}/customer`,
        method: "GET",
        params: data?.params,
      }),
    }),
    getCustomerLocation: builder.query({
      query: (data) => ({
        url: `work/township/${data?.township_id}/customer-location`,
        method: "GET",
        params: data?.params,
      }),
    }),
  }),
});

export const { useGetCustomerListsQuery, useGetCustomerLocationQuery } =
  customerApi;
