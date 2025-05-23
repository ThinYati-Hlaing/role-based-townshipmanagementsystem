import { baseApi } from "../../api/baseApi";
import { revalidate } from "../../services/revalidate";

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    CreateCustomer: builder.mutation({
      query: (body) => ({
        url: `/customer`,
        params: { name: body?.name },
        method: "POST",
        body,
      }),
      invalidatesTags: [revalidate.customer],
    }),
    updateCustomer: builder.mutation({
      query: (data) => ({
        url: `/customer/${data?.id}`,
        method: "PUT",
        body: data?.data,
      }),
      invalidatesTags: [revalidate.customer],
    }),
    getCustomerLists: builder.query({
      query: (data) => ({
        url: `/work/township/${data?.township_id}/customer`,
        method: "GET",
        params: data?.params,
      }),
      providesTags: [revalidate.customer],
    }),

    deleteCustomer: builder.mutation({
      query: (data) => ({
        url: `/customer/delete_request`,
        method: "POST",
        body: data?.data,
      }),
      invalidatesTags: [revalidate.customer],
    }),
    getCustomerTypeLists: builder.query({
      query: () => ({
        url: `/customer/type`,
        method: "GET",
      }),
      providesTags: [revalidate.customer],
    }),
    getCropLists: builder.query({
      query: ({ lang = "en" }) => ({
        url: `customer/type_of_crop?lang=${lang}`,
        method: "GET",
      }),
      providesTags: [revalidate.customer],
    }),
    getCustomerLocation: builder.query({
      query: (data) => ({
        url: `work/township/${data?.township_id}/customer-location`,
        method: "GET",
        params: data?.params,
      }),
      providesTags: [revalidate.customer],
    }),
    createCustomerLocation: builder.mutation({
      query: (data) => ({
        url: `customer/${data?.id}/location`,
        method: "POST",
        body: data?.data,
      }),
      invalidatesTags: [revalidate.customer],
    }),
    updateCustomerLocation: builder.mutation({
      query: (data) => ({
        url: `customer/location/${data?.id}`,
        method: "PUT",
        body: data?.data,
      }),
      invalidatesTags: [revalidate.customer],
    }),
    deleteCustomerLocation: builder.mutation({
      query: (data) => ({
        url: `customer/location/${data?.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [revalidate.customer],
    }),
    getCustomerDetail: builder.query({
      query: (data) => ({
        url: `customer/${data?.id}`,
        method: "GET",
        params: data?.params,
      }),
      providesTags: [revalidate.customer],
    }),
    getCustomerTypeList: builder.query({
      query: () => ({
        url: `customer/type`,
        method: "GET",
      }),
      providesTags: [revalidate.customer],
    }),
  }),
});

export const {
  useCreateCustomerMutation,
  useUpdateCustomerMutation,
  useGetCustomerListsQuery,
  useDeleteCustomerMutation,
  useGetCustomerTypeListsQuery,
  useGetCropListsQuery,
  useGetCustomerLocationQuery,
  useCreateCustomerLocationMutation,
  useUpdateCustomerLocationMutation,
  useDeleteCustomerLocationMutation,
  useGetCustomerDetailQuery,
  useGetCustomerTypeListQuery,
} = customerApi;
