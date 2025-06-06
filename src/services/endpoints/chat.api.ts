import { baseApi } from "../../api/baseApi";
import { revalidate } from "../revalidate";

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder: any) => ({
    getNewMessageList: builder.query({
      query: (data: any) => ({
        url: `/discussion/${data.id}/new`,
        method: "GET",
        params: data.data,
      }),
      providesTags: [revalidate.chat],
    }),
    getOldMessageList: builder.query({
      query: (data: any) => ({
        url: `/discussion/${data.id}/old`,
        method: "GET",
        params: data.data,
      }),
      providesTags: [revalidate.chat],
    }),
    getDiscussionDetail: builder.query({
      query: (data: any) => ({
        url: `/discussion/${data.id}`,
        method: "GET",
      }),
      providesTags: [revalidate.chat],
    }),
    createMessage: builder.mutation({
      query: (data) => ({
        url: `/discussion/${data?.id}/message`,
        method: "POST",
        body: data?.data,
      }),
      invalidatesTags: [revalidate.chat],
    }),
  }),
});

export const {
  useLazyGetNewMessageListQuery,
  useLazyGetOldMessageListQuery,
  useLazyGetDiscussionDetailQuery,
  useCreateMessageMutation,
} = chatApi;
