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
  }),
});

export const { useGetTaskListsQuery } = taskApi;
