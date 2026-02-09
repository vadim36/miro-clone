import { useState } from "react";
import { BoardListSort, type BoardsListSortType } from "./use-boards-list";

export function useBoardsFilters() {
  const [search, setSearch] = useState<string>("");
  const [sort, setSort] = useState<BoardsListSortType>(
    BoardListSort.lastOpenedAt,
  );

  return {
    search,
    sort,
    setSearch,
    setSort,
  };
}
