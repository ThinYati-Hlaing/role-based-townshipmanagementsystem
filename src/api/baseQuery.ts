/* eslint-disable @typescript-eslint/no-explicit-any */
import { fetchBaseQuery, retry, BaseQueryFn } from "@reduxjs/toolkit/query";
import type { RootState } from "../redux/store"; // Assuming you have a RootState type for Redux state
import { decryptToken } from "../utils/crypto";
// import { systemLogout } from "../redux/slices/auth/auth.slice";
import { setErrorInfo } from "../redux/slices/global/error.slice";
import { systemLogout } from "@/redux/slices/auth/auth.slice";
// import { isTokenExpired } from '../libs/time';

type BaseQueryArgs = Parameters<BaseQueryFn>;

// Custom retry logic using retry.fail for specific errors
const customBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BASE_API_URL,
  // mode: "cors",
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const { accessToken: token } = state.auth; 

    // headers.set("Content-Type", "application/json");
    // headers.set("accept", "application/json");
    if (token) {
      const decryptedToken = decryptToken(token);
      headers.set("access-token", `${decryptedToken}`);
    }

    return headers;
  },
});

const status_codes = [200, 201, 204, 400, 401, 500];

const baseQuery = retry(
  async (args, api, extraOptions) => {
    const result = await customBaseQuery(args, api, extraOptions);

    // Prevent retry
    const isStopRetry =
      result?.error &&
      typeof result.error.status === "number" &&
      status_codes.includes(result.error.status);

    if (isStopRetry) {
      return retry.fail(result); // Stops retries for specific status codes
    }

    return result;
  },
  {
    maxRetries: 5, // Retry for up to 5 attempts for network or server errors
  },
);

// Function to refresh the access token using the refreshToken mutation

// const refreshAccessToken = async (api: any) => {
//   const refreshToken = api.getState().auth.refreshToken;

//   if (!refreshToken) {
//     // If there is no refresh token, log the user out
//     api.dispatch(systemLogout());
//     // toast
//     toast("System error, please login again!", {
//       icon: "⚠",
//     });

//     return null;
//   }

//   console.log(refreshToken, "refreshToken from refreshAccessToken");

//   // Call the refreshToken mutation using the authApi
//   const refreshResult = await api.dispatch(
//     authApi.endpoints.refreshToken.initiate({
//       refreshToken: decryptToken(refreshToken),
//     }) // No arguments needed if the body is void
//   );

//   // console.log(refreshResult, 'refreshResult');

//   if (refreshResult?.data?.accessToken) {
//     // Save the new access token
//     const newAccessToken = refreshResult.data.accessToken;

//     return newAccessToken;
//   } else {
//     // If the refresh token is invalid, log the user out
//     api.dispatch(systemLogout());

//     // toast
//     toast("Your session expired, please login again!", {
//       icon: "⚠",
//     });

//     return null;
//   }
// };

// let hasRefreshed = false;

export const baseQueryWithErrorHandling = async (
  args: BaseQueryArgs[0],
  api: BaseQueryArgs[1],
  extraOptions: BaseQueryArgs[2],
): Promise<any> => {
  const result = await baseQuery(args, api, extraOptions);
  // console.log(result, "result");

  if (result.error) {
    const errorStatus = result.error as any;
    console.log(errorStatus, "errorStatus");
  
    if (
      errorStatus?.error?.status === 401 || errorStatus.error.status === 403
    ) { 
      api.dispatch(systemLogout());

      // || errorStatus.error.status === 403
      //   hasRefreshed = true; // Prevent multiple refresh attempts

      //   const newAccessToken = await refreshAccessToken(api);

      //   if (newAccessToken) {
      //     // Retry the original request with the new token
      //     args.headers = {
      //       ...args.headers,
      //       Authorization: `Bearer ${newAccessToken}`,
      //     };

      //     result = await baseQuery(args, api, extraOptions); // Retry the original request
      //   } else {
      //     // If the refresh token is invalid, log the user out
      //     api.dispatch(systemLogout());
      //     return result; // Return the original result if the refresh token is invalid
      //   }
      // api.dispatch({ type: "auth/systemLogout" });
      // api.dispatch(systemLogout());
    }

    if (errorStatus.status === "FETCH_ERROR") {
      api.dispatch(
        setErrorInfo({
          type: "error",
          message: "Network error (Please try again)",
          status: 500,
        }),
      );
    }
  }

  return result;
};
