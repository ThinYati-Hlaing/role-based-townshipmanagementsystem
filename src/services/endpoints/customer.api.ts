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
    getCustomerTypeLists: builder.query({
      query: () => ({
        url: `/customer/type`,
        method: "GET",
      }),
    }),
    getCropLists: builder.query({
      query: () => ({
        url: `customer/type_of_crop`,
        method: "GET",
      }),
    }),
    getCustomerLocation: builder.query({
      query: (data) => ({
        url: `work/township/${data?.township_id}/customer-location`,
        method: "GET",
        params: data?.params,
      }),
    }),
    getCustomerDetail: builder.query({
      query: (data) => ({
        url: `customer/${data?.id}`,
        method: "GET",
        params: data?.params,
      }),
    }),
  }),
});

export const {
  useGetCustomerListsQuery,
  useGetCustomerTypeListsQuery,
  useGetCropListsQuery,
  useGetCustomerLocationQuery,
  useGetCustomerDetailQuery,
} = customerApi;
