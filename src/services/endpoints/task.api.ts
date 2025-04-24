import { UpdateTask } from "@/pages";
import { baseApi } from "../../api/baseApi";
import { revalidate } from "../../services/revalidate";

export const taskApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createTask: builder.mutation({
      query: (data) => ({
        url: `/task`,
        method: "POST",
        body: data,
      }),
    }),
    editTask: builder.mutation({
      query: (data) => ({
        url: `/task/${data?.id}`,
        method: "POST",
        body: data.data,
      }),
    }),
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
      providesTags: [revalidate.planreport],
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
  useCreateTaskMutation,
  useEditTaskMutation,
  useGetTaskListsQuery,
  useGetTaskDetailQuery,
  useGetPlansReportsQuery,
} = taskApi;
