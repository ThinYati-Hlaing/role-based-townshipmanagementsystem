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
          getCashRemitList: builder.query<CashRemitResType, any>({
             query: (data) => ({
               url: `/cash/remittance`,
               method: "GET",
               params: {
                  per_page: data.per_page,
                  page_no: data.page_no,
                  month: data.month,
                  year: data.year,
                  status: data.status,
                  my_remittance: data.my_remittance,
                  township_id: data.township_id,
                  employee_id: data.employee_id
               },
             })
           }),
           getCashCollectionRemitDetailList: builder.query<CashRemitDetailsType, any>({
             query: ({id}) => ({
               url: `/cash/remittance/${id}`,
               method: "GET",
             })
           }),
           createCashRemitCollection: builder.mutation<CashRemitResType, any>({
                 query: (data) => ({
                   url: `/cash/remittance`,
                   method: "POST",
                   body: data?.data,
                   headers: {
                     "access-token": data?.token,
                   },
                 }),
                 invalidatesTags: [revalidate.cash],
           }),
           updateCashRemit: builder.mutation<CashRemitResType,any>({
                     query: (data) => ({
                       url: `/cash/remittance/${data?.id}`,
                       method: "PUT",
                       body: data?.data,
                       headers: {
                         "access-token": data?.token,
                       },
                     }),
                     invalidatesTags: [revalidate.cash]
                   }),
           deleteCashRemit: builder.mutation<CashRemitResType,any>({
                     query: (data) => ({
                       url: `/cash/remittance/${data?.id}`,
                       method: "DELETE",
                       body: data?.data,
                       headers: {
                         "access-token": data?.token,
                       },
                     }),
                     invalidatesTags: [revalidate.cash]
                   }),
                   getCashPaymentType: builder.query<CashPaymentType, any>({
                     query: () => ({
                       url: `/payment/type`,
                       method: "GET",
                     })
                   }),
                   createCasheceipt: builder.mutation<CashRemitResType, any>({
                     query: (data) => ({
                       url: `/cash/receipt`,
                       method: "POST",
                       body: data?.data,
                       headers: {
                         "access-token": data?.token,
                       },
                     }),
                     invalidatesTags: [revalidate.cash],
                   }),
                  approveCashRemittance: builder.mutation<CashRemitResType, any>({
                     query: (data) => ({
                       url: `/cash/remittance/${data?.id}/approval`,
                       method: "PUT",
                       body: data?.data,
                       headers: {
                         "access-token": data?.token,
                       },
                     }),
                     invalidatesTags: [revalidate.cash],
                   }),
                   deletePaymentReceipt: builder.mutation<CashRemitResType, any>({
                     query: (data) => ({  
                       url: `/cash/receipt/${data?.id}`,
                       method: "DELETE",
                       body: data?.data,
                       headers: {
                          "access-token": data?.token,
                       }
                      }),
                      invalidatesTags: [revalidate.cash],
                   }),
                   removeCashRemittance: builder.mutation<CashRemitResType, any>({
                     query: (data) => ({
                       url: `/cash/remittance/${data?.id}/cash-receive/${data?.remittance_id}`,
                       method: "DELETE",
                       body: data?.data,
                       headers: {
                         "access-token": data?.token,
                       },
                     }),
                     invalidatesTags: [revalidate.cash],
                   }),
     })
 });
 
 export const {useGetCashCollectionReceiveDetailListQuery, useGetCashReceiveListQuery,useCreateCashReceiveCollectionMutation,
    useUpdateCashReceiveMutation, useDeleteCashReceiveMutation, useGetCashRemitListQuery,useGetCashCollectionRemitDetailListQuery,
    useCreateCashRemitCollectionMutation,useUpdateCashRemitMutation,useDeleteCashRemitMutation,useGetCashPaymentTypeQuery,
    useCreateCasheceiptMutation, useApproveCashRemittanceMutation,useRemoveCashRemittanceMutation,useDeletePaymentReceiptMutation
 } = cashCollectionApi;