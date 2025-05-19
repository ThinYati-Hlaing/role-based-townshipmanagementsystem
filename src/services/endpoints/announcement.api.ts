import { baseApi } from "../../api/baseApi";

export const announcementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAnnouncementList: builder.query({
      query: (data) => ({
        url: `/announcement`,
        method: "GET",
        params: data,
      }),
    }),
  }),
});

export const { useGetAnnouncementListQuery } = announcementApi;
