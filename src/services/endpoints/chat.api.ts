import { baseApi } from "../../api/baseApi";

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder: any) => ({
    getOldMessageList: builder.query({
      query: (data) => ({
        url: `/discussion/${data.id}/old`,
        method: "GET",
        params: data.data,
      }),
    }),
    getDiscussionDetail: builder.query({
      query: (data) => ({
        url: `/discussion/${data.id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useLazyGetOldMessageListQuery,
  useLazyGetDiscussionDetailQuery,
} = chatApi;
