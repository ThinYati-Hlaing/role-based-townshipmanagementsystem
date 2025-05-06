import { baseApi } from "../../api/baseApi";

export const nrcApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNrcType: builder.query({
      query: () => ({
        url: `/nrc/type`,
        method: "GET",
      }),
    }),
    getNrcLists: builder.query({
      query: () => ({
        url: `/nrc/setting`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetNrcTypeQuery, useGetNrcListsQuery } = nrcApi;
