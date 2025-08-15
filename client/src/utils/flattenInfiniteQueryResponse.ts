import { type InfiniteData } from "@reduxjs/toolkit/query";
import { useMemo } from "react";

import { type WithPaginationResponse } from "./types";

type InfiniteDataResponse<DataType> =
  | InfiniteData<WithPaginationResponse<DataType>, string>
  | undefined;

export function flattenInfiniteQueryResponse<DataType>(
  response: InfiniteDataResponse<DataType>,
): DataType[] | undefined {
  return response?.pages.flatMap((page) => page.data);
}

export function useFlattenInfiniteQueryResponse<DataType>(
  response: InfiniteDataResponse<DataType>,
): DataType[] {
  return useMemo(() => {
    return flattenInfiniteQueryResponse(response) ?? [];
  }, [response]);
}
