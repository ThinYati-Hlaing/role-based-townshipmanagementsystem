 import { baseApi } from "@/api/baseApi";
 
 const cashCollectionApi = baseApi.injectEndpoints({
     endpoints: (builder) => ({
         getCashReceiveList: builder.query<EmployeeListResType, any>({
             query: (params) => ({
                 url: `/cash/receive`,
                 method: "GET",
                 params: {
                  township_id: params.township_id,

                 }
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