import { baseApi } from "@/api/baseApi";
import { KnowledgeListsCreateType, KnowledgeListsDeleteType, KnowledgeListsDetailType, KnowledgeListsResType, KnowledgeListsUpdateType } from "@/types/knowledgeSharing";

const knowledgeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getKnowledgeList: builder.query<KnowledgeListsResType, any>({
      query: ({ keyword = "", per_page = 20, page_no = 1 }) => ({
        url: `knowledge?page_no=${page_no}&keyword=${keyword}&per_page=${per_page}`,
        method: "GET",
      }),
    }),
    getKnowledgeListDetail: builder.query<KnowledgeListsDetailType, any>({
      query: ({ id }) => ({
        url: `/knowledge/${id}`,
        method: "GET",
      }),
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
