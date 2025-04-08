import { baseApi } from "../../api/baseApi";

export const photoApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    photoUpload: builder.mutation({
      query: (data) => ({
        url: "/upload/media",
        method: "POST",
        body: data?.data,
        headers: {
          "access-token": data?.token,
        },
      }),
    }),
    deleteMedia: builder.mutation({
      query: (data) => ({
        url: `/delete/media/${data?.id}`,
        method: "DELETE",
        body: data?.data,
        headers: {
          "access-token": data?.token,
        },
      }),
    }),
  }),
});

export const { usePhotoUploadMutation, useDeleteMediaMutation } = photoApi;
