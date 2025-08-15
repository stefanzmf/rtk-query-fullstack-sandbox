import { api } from "@core";
import { type WithPaginationResponse, type WithPaginationParams } from "@utils";

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: Date;
};

type UsersListResponse = WithPaginationResponse<User>;

type UsersListParams = WithPaginationParams | void;

const encodeParams = (params?: UsersListParams) => {
  if (!params) return "";

  const p = new URLSearchParams();

  if (params.after) p.append("after", params.after);
  if (params.before) p.append("before", params.before);

  const limit = params.limit ?? 10;
  p.append("limit", limit.toString());

  return p.toString();
};

const itemsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getUsersList: build.infiniteQuery<
      UsersListResponse,
      UsersListParams,
      string
    >({
      infiniteQueryOptions: {
        initialPageParam: "",
        getNextPageParam: (lastResponse) => {
          return lastResponse?.pagination?.after;
        },
      },
      query: ({ queryArg, pageParam }) => {
        return `/users?${encodeParams({ ...queryArg, after: pageParam })}`;
      },
    }),

    insertUser: build.mutation<
      { user: User; index: number },
      {
        index: number;
      }
    >({
      query: (body) => ({
        url: `/users/insert`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useGetUsersListInfiniteQuery, useInsertUserMutation } = itemsApi;
