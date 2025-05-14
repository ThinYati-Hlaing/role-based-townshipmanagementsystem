 import { CheckInOutApprovalParams, CheckInOutApprovalResType, CheckInOutApprovalType } from "@/types/checkInOutApproval";
import { baseApi } from "../../api/baseApi";
 
 const checkInOutApprovalApi = baseApi.injectEndpoints({
   endpoints: (builder) => ({
     getCheckInOutApproval: builder.query<CheckInOutApprovalResType, CheckInOutApprovalParams>({
       query: (params) => ({
         url: `/attendance`,
         method: "GET",
         params: {
            township_id: params.township_id,
            approval_status: params.approval_status,
            my_attendance: params.my_attendance,
            with_approval: params.with_approval,
            employee_id: params.employee_id,
            page_no : params.page_no,
            per_page : params.per_page,
            month: params.month,
            year: params.year,
         }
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
 