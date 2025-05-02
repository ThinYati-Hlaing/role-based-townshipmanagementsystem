import { baseApi } from "../../api/baseApi";
import { revalidate } from "../../services/revalidate";
export const planreportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createPlan: builder.mutation({
      query: (data) => ({
        url: `/plan`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [revalidate.planreport],
    }),
    createReport: builder.mutation({
      query: (data) => ({
        url: `/report`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [revalidate.planreport],
    }),
    updatePlan: builder.mutation({
      query: (data) => ({
        url: `/plan/${data?.id}`,
        method: "PUT",
        body: data.data,
      }),
      invalidatesTags: [revalidate.planreport],
    }),
    updateReport: builder.mutation({
      query: (data) => ({
        url: `/report/${data?.id}`,
        method: "PUT",
        body: data.data,
      }),
      invalidatesTags: [revalidate.planreport],
    }),
  }),
});

export const {
  useCreatePlanMutation,
  useCreateReportMutation,
  useUpdatePlanMutation,
  useUpdateReportMutation,
} = planreportApi;
