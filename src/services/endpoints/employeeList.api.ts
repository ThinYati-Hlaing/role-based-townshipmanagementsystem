import { baseApi } from "@/api/baseApi";

const employeeListApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getEmployeeList: builder.query<EmployeeListResType, any>({
            query: ({keyword = "", per_page = 500, page_no = 1, total_items = 418, phone = "",position_id = "",lang="",township_id = "" }) => ({
                url: `/employee?page_no=${page_no}&per_page=${per_page}& total_items=${total_items}&keyword=${keyword}&phone=${phone}&position_id=${position_id}&lang=${lang}&township_id=${township_id}`,
                method: "GET",
            })
        }),
        getEmployeeListDetail: builder.query<EmployeeListDetailResType, any>({
            query: ({id}) => ({
                url: `/employee/${id}`,
                method: "GET",
            })
        }),
        getEmployeeResignedList : builder.query<EmployeeResignedListResType, any>({
            query : ({keyword = "", per_page = 20, page_no = 1}) => ({
                url : `/employee/resign?keyword=${keyword}&per_page=${per_page}&page_no=${page_no}`,
                method : "GET",
            })
        })
    })
});

export const {useGetEmployeeListQuery,useLazyGetEmployeeListQuery,useGetEmployeeListDetailQuery,useLazyGetEmployeeListDetailQuery,
    useGetEmployeeResignedListQuery, useLazyGetEmployeeResignedListQuery
} = employeeListApi;