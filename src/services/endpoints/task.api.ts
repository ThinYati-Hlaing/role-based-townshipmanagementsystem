import { baseApi } from "../../api/baseApi";

export const taskApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTaskLists: builder.query({
      query: (data) => ({
        url: `/work/township/${data?.id}/task`,
        method: "GET",
        params: data.params,
      }),
    }),
    getTaskDetail: builder.query({
      query: (data) => ({
        url: `/task/${data?.id}`,
        method: "GET",
      }),
    }),
    getPlansReports: builder.query({
      query: (data) => ({
        url: `/work/township/${data?.id}/plan_report`,
        method: "GET",
        params: data.params,
      }),
    }),
  }),
});

export const {
  useGetTaskListsQuery,
  useGetTaskDetailQuery,
  useGetPlansReportsQuery,
} = taskApi;
