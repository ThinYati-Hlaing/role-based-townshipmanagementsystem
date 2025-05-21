import { baseApi } from "../../api/baseApi";

export const suggestionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createSuggestion: builder.mutation({
      query: (data) => ({
        url: `/suggestion`,
        method: "POST",
        body: data,
      }),
    }),
    getSuggestionList: builder.query({
      query: () => ({
        url: `suggestion/types`,
        method: "GET",
      }),
    }),
  }),
});

export const { useCreateSuggestionMutation, useGetSuggestionListQuery } =
  suggestionApi;
