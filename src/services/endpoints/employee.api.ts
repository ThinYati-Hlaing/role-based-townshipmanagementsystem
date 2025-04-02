import { baseApi } from "../../api/baseApi";

export const employeeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmployeeLists: builder.query({
      query: ({
        keyword = "wai aung",
        phone = "0912345333",
        position_id = 1,
        township_id = 31,
      }) => ({
        url: `/employee?keyword=${keyword}&phone=${phone}&position_id=${position_id}&township_id=${township_id}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetEmployeeListsQuery } = employeeApi;
