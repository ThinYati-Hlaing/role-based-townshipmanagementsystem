import { baseApi } from "../../api/baseApi";
import { revalidate } from "../revalidate";

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder: any) => ({
    getNewMessageList: builder.query({
      query: (data: any) => ({
        url: `/discussion/${data.id}/new`,
        method: "GET",
        // params: data.data,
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
    getMentionList: builder.query({
      query: (data: any) => ({
        url: `/chat/employee`,
        method: "GET",
        params: data.data,
      }),
      providesTags: [revalidate.chat],
    }),
    createMessage: builder.mutation({
      query: (data: any) => ({
        url: `/discussion/${data?.id}/message`,
        method: "POST",
        body: data?.data,
      }),
      invalidatesTags: [revalidate.chat],
    }),
    updateMessage: builder.mutation({
      query: (data: any) => ({
        url: `/discussion/${data?.id}/message/${data?.messageId}`,
        method: "PUT",
        body: data?.data,
      }),
    }),
    deleteMessage: builder.mutation({
      query: (data: any) => ({
        url: `/discussion/${data?.id}/message/${data?.messageId}`,
        method: "DELETE",
      }),
    }),
    sendAttachment: builder.mutation({
      query: (data: any) => ({
        url: `/discussion/${data?.id}/attachment`,
        method: "POST",
        body: data?.data,
      }),
    }),
  }),
});

export const {
  useLazyGetNewMessageListQuery,
  useLazyGetOldMessageListQuery,
  useLazyGetDiscussionDetailQuery,
  useLazyGetMentionListQuery,
  useGetMentionListQuery,
  useCreateMessageMutation,
  useUpdateMessageMutation,
  useDeleteMessageMutation,
  useSendAttachmentMutation,
} = chatApi;
