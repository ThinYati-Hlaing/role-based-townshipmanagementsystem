 import { CheckInOutApprovalResType, CheckInOutApprovalType } from "@/types/checkInOutApproval";
import { baseApi } from "../../api/baseApi";
 
 const checkInOutApprovalApi = baseApi.injectEndpoints({
   endpoints: (builder) => ({
     getCheckInOutApproval: builder.query<CheckInOutApprovalResType, any>({
       query: ({ township_id, approval_status }) => ({
         url: `/attendance?with_approval=true&approval_status=${approval_status}&township_id=${township_id}`,
         method: "GET",
       }),
     }),
     getCheckInOutApprovalDetail: builder.query<CheckInOutApprovalType, any>({
       query: ({id}) => ({
         url: `/attendance/${id}`, 
         method: "GET",
       }),
     }),
   }),

 });
 
 export const { useGetCheckInOutApprovalQuery, useLazyGetCheckInOutApprovalQuery, useGetCheckInOutApprovalDetailQuery, useLazyGetCheckInOutApprovalDetailQuery} = checkInOutApprovalApi;
 