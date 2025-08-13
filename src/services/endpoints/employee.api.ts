import { baseApi } from "../../api/baseApi";

export const employeeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmployeeLists: builder.query({
      query: (data) => ({
        url: `/employee`,
        method: "GET",       
        params: data.data,
      }),
    }),
  }),
});

export const { useGetEmployeeListsQuery, useLazyGetEmployeeListsQuery } =
  employeeApi;
