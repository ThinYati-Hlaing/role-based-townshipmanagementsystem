import { baseApi } from "@/api/baseApi";
import { KnowledgeListsCreateType, KnowledgeListsDeleteType, KnowledgeListsDetailType, KnowledgeListsResType, KnowledgeListsUpdateType } from "@/types/knowledgeSharing";
import { revalidate } from "../revalidate";

const knowledgeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getKnowledgeList: builder.query<KnowledgeListsResType, any>({
      query: ({ keyword = "", per_page = "", page_no = "", lang="" }) => ({
        url: `knowledge?page_no=${page_no}&keyword=${keyword}&per_page=${per_page}&lang=${lang}`,
        method: "GET",
      }),
      providesTags: [revalidate.knowledge],
    }),
    getKnowledgeListDetail: builder.query<KnowledgeListsDetailType, any>({
      query: ({ id }) => ({
        url: `/knowledge/${id}`,
        method: "GET",
      }),
      providesTags: [revalidate.knowledge],
    }),
    createKnowledge: builder.mutation<KnowledgeListsCreateType, any>({
      query: (data) => ({
        url: `/knowledge`,
        method: "POST",
        body: data?.data,
        headers: {
          "access-token": data?.token,
        },
      }),
      invalidatesTags: [revalidate.knowledge],
    }),
    updateKnowledge: builder.mutation<KnowledgeListsUpdateType,any>({
      query: (data) => ({
        url: `/knowledge/${data?.id}`,
        method: "PUT",
        body: data?.data,
        headers: {
          "access-token": data?.token,
        },
      }),
      invalidatesTags: [revalidate.knowledge]
    }),
    deleteKnowledge: builder.mutation<KnowledgeListsDeleteType,any>({
      query: (data) => ({
        url: `/knowledge/${data?.id}`,
        method: "DELETE",
        body: data?.data,
        headers: {
          "access-token": data?.token,
        },
      }),
      invalidatesTags: [revalidate.knowledge],
    }),
  }),
});

export const {
  useGetKnowledgeListQuery,
  useLazyGetKnowledgeListQuery,
  useGetKnowledgeListDetailQuery,
  useLazyGetKnowledgeListDetailQuery,
  useCreateKnowledgeMutation,
  useDeleteKnowledgeMutation,
  useUpdateKnowledgeMutation,
} = knowledgeApi;
