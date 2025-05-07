import { CreateCustomer } from "@/pages";
import { baseApi } from "../../api/baseApi";
import { revalidate } from "../../services/revalidate";

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    CreateCustomer: builder.mutation({
      query: (body) => ({
        url: `/customer`,
        method: "POST",
        body,
      }),
      invalidatesTags: [revalidate.customer],
    }),
    getCustomerLists: builder.query({
      query: (data) => ({
        url: `/work/township/${data?.township_id}/customer`,
        method: "GET",
        params: data?.params,
      }),
    }),
    deleteCustomer: builder.mutation({
      query: () => ({
        url: `/customer/delete_request`,
        method: "DELETE",
      }),
      invalidatesTags: [revalidate.customer],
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
    }),
  }),
});

export const {
  useCreateCustomerMutation,
  useGetCustomerListsQuery,
  useDeleteCustomerMutation,
  useGetCustomerTypeListsQuery,
  useGetCropListsQuery,
  useGetCustomerLocationQuery,
  useCreateCustomerLocationMutation,
  useUpdateCustomerLocationMutation,
  useGetCustomerDetailQuery,
  useGetCustomerTypeListQuery,
} = customerApi;
