 import { baseApi } from "@/api/baseApi";
 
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
     })
 });
 
 export const {useGetCashCollectionReceiveDetailListQuery, useGetCashReceiveListQuery} = cashCollectionApi;