 import { baseApi } from "@/api/baseApi";
 
 const cashCollectionApi = baseApi.injectEndpoints({
     endpoints: (builder) => ({
         getCashReceiveList: builder.query<EmployeeListResType, any>({
             query: (data) => ({
                 url: `/cash/receive?status=to_remit`,
                 method: "GET",
                 params: data.params,
             })
         }),
         getCashCollectionReceiveDetailList: builder.query<EmployeeListDetailResType, any>({
             query: ({id}) => ({
                 url: `/cash/receive/${id}`,
                 method: "GET",
             })
         }),
     })
 });
 
 export const {useGetCashCollectionReceiveDetailListQuery, useGetCashReceiveListQuery} = cashCollectionApi;