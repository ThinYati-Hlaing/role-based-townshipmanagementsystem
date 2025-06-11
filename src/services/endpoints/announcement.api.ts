import { baseApi } from "../../api/baseApi";
import { revalidate } from "../revalidate";

export const announcementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAnnouncementList: builder.query({
      query: (data) => ({
        url: `/announcement`,
        method: "GET",
        params: data,
      }),
      providesTags: [revalidate.announcement],
    }),
    createAnnouncement: builder.mutation({
      query: (data) => ({
        url: `/announcement`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [revalidate.announcement],
    }),
    approveAnnouncement: builder.mutation({
      query: ({ id, state }) => ({
        url: `announcement/${id}/approval`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: { state },
      }),
      invalidatesTags: [revalidate.announcement],
    }),
    updateAnnouncement: builder.mutation({
      query: (data) => ({
        url: `announcement/${data?.id}`,
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: data,
      }),
      invalidatesTags: [revalidate.announcement],
    }),
    getAnnouncementDetail: builder.query({
      query: (data) => ({
        url: `announcement/${data?.id}`,
        method: "GET",
        params: data?.data,
      }),
      providesTags: [revalidate.announcement],
    }),
    deleteAnnouncement: builder.mutation({
      query: (id) => ({
        url: `announcement/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [revalidate.announcement],
    }),
  }),
});

export const {
  useGetAnnouncementListQuery,
  useCreateAnnouncementMutation,
  useApproveAnnouncementMutation,
  useUpdateAnnouncementMutation,
  useGetAnnouncementDetailQuery,
  useLazyGetAnnouncementDetailQuery,
  useDeleteAnnouncementMutation,
} = announcementApi;
