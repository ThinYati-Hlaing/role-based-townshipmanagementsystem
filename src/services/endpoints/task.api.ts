// import { access } from "fs";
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
      invalidatesTags: [revalidate.task],
    }),
    editTask: builder.mutation({
      query: (data) => ({
        url: `/task/${data?.id}`,
        method: "PUT",
        body: data.data,
        headers: {
          "Content-Type": "application/json",
          access_token: data?.access_token,
        },
      }),
      invalidatesTags: [revalidate.task],
    }),
    getTaskLists: builder.query({
      query: (data) => ({
        url: `/work/township/${data?.id}/task`,
        method: "GET",
        params: data.params,
      }),
      providesTags: [revalidate.task],
    }),
    getTaskDetail: builder.query({
      query: (data) => ({
        url: `/task/${data?.id}`,
        method: "GET",
      }),
      providesTags: [revalidate.planreport, revalidate.task],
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
