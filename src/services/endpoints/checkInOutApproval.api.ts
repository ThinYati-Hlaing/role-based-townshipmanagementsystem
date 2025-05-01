 import { CheckInOutApprovalResType, CheckInOutApprovalType } from "@/types/checkInOutApproval";
import { baseApi } from "../../api/baseApi";
 
 const checkInOutApprovalApi = baseApi.injectEndpoints({
   endpoints: (builder) => ({
     getCheckInOutApproval: builder.query<CheckInOutApprovalResType, any>({
       query: ({ township_id, approval_status,page_no = 1, per_page = 10, month,year }) => ({
         url: `/attendance?page_no=${page_no}&per_page=${per_page}&month=${month}&year=${year}&my_attendance=true&with_approval=true&approval_status=${approval_status}&township_id=${township_id}`,
         method: "GET",
       }),
     }),

    //  attendance?page_no=1&per_page=20&month=3&year=2025&my_attendance=True&approval_status=pending&with_approval=true&township_id=1
     getCheckInOutApprovalDetail: builder.query<CheckInOutApprovalType, any>({
       query: ({id}) => ({
         url: `/attendance/${id}`, 
         method: "GET",
       }),
     }),
     createCheckInOutApproval: builder.mutation({
      query: (data) => ({
        url: `/attendance/${data?.id}`,
        method: "PUT",
        body: data?.data,
        headers: {
          "access-token": data?.token,
        },
      }),
    }),
   }),
   });
 
 export const { useGetCheckInOutApprovalQuery, useLazyGetCheckInOutApprovalQuery, useGetCheckInOutApprovalDetailQuery, useLazyGetCheckInOutApprovalDetailQuery, useCreateCheckInOutApprovalMutation} = checkInOutApprovalApi;
 