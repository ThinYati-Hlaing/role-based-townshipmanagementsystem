 import { baseApi } from "@/api/baseApi";
import { revalidate } from "../revalidate";
 
 const cashCollectionApi = baseApi.injectEndpoints({
     endpoints: (builder) => ({
         getCashReceiveList: builder.query<CashReceiveResType, any>({
             query: (data) => ({
                 url: `/cash/receive`,
                 method: "GET",
                 params: {
                    page_no: data.page_no,
                    per_page: data.per_page,
                    month: data.month,
                    year: data.year,
                    status: data.status,
                    township_id: data.township_id,
                    employee_id: data.employee_id
                 },
             })
         }),
         getCashCollectionReceiveDetailList: builder.query<CashReceiveDetailsType, any>({
             query: ({id}) => ({
                 url: `/cash/receive/${id}`,
                 method: "GET",
             })
         }),
         createCashReceiveCollection: builder.mutation<CashReceiveResType, any>({
               query: (data) => ({
                 url: `/cash/receive`,
                 method: "POST",
                 body: data?.data,
                 headers: {
                   "access-token": data?.token,
                 },
               }),
               invalidatesTags: [revalidate.cash],
             }),
         updateCashReceive: builder.mutation<CashReceiveResType,any>({
                   query: (data) => ({
                     url: `/cash/receive/${data?.id}`,
                     method: "PUT",
                     body: data?.data,
                     headers: {
                       "access-token": data?.token,
                     },
                   }),
                   invalidatesTags: [revalidate.cash]
                 }),
        deleteCashReceive: builder.mutation<CashReceiveResType,any>({
                   query: (data) => ({
                     url: `/cash/receive/${data?.id}`,
                     method: "DELETE",
                     body: data?.data,
                     headers: {
                       "access-token": data?.token,
                     },
                   }),
                   invalidatesTags: [revalidate.cash]
                 }),
             
     })
 });
 
 export const {useGetCashCollectionReceiveDetailListQuery, useGetCashReceiveListQuery,useCreateCashReceiveCollectionMutation,
    useUpdateCashReceiveMutation, useDeleteCashReceiveMutation
 } = cashCollectionApi;