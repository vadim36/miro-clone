import type { BoardsListSortType } from "./use-boards-list";

type BoardsFilters = {
  search: string;
  sort: BoardsListSortType;
};

export function useBoardsFilters({}: BoardsFilters) {}
