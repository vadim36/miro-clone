import { rqClient } from "@/shared/api";
import { useInfinityScroll } from "@/shared/lib/react";
import { keepPreviousData } from "@tanstack/react-query";
import { type RefCallback } from "react";

export const BoardListSort = {
  createdAt: "createdAt",
  updatedAt: "updatedAt",
  lastOpenedAt: "lastOpenedAt",
  name: "name",
} as const;
export type BoardsListSortType =
  (typeof BoardListSort)[keyof typeof BoardListSort];
type UseBoardsListType = Partial<{
  limit: number;
  search: string;
  isFavorite: boolean;
  sort: BoardsListSortType;
}>;

export function useBoardsList({
  limit = 10,
  search,
  isFavorite,
  sort,
}: UseBoardsListType) {
  const { fetchNextPage, data, isFetchingNextPage, isPending, hasNextPage } =
    rqClient.useInfiniteQuery(
      "get",
      "/boards",
      {
        params: {
          query: {
            page: 1,
            limit,
            search,
            isFavorite,
            sort,
          },
        },
      },
      {
        initialPageParam: 1,
        pageParamName: "page",
        getNextPageParam: (previousPage, _, previosPageParams) => {
          return Number(previosPageParams) < previousPage.totalPages
            ? Number(previosPageParams) + 1
            : null;
        },
        placeholderData: keepPreviousData,
      },
    );

  const cursorRef: RefCallback<HTMLDivElement> =
    useInfinityScroll(fetchNextPage);
  const boards = data?.pages.flatMap((page) => page.list) ?? [];

  return {
    boards,
    cursorRef,
    isFetchingNextPage,
    isPending,
    hasNextPage,
  };
}
