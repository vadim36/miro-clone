import { useState } from "react";
import { useBoardsList } from "./model/use-boards-list";
import { ViewModeToggle, type ViewMode } from "./ui/view-mode-toggle";
import {
  BoardsListLayout,
  BoardsListLayoutContent,
  BoardsListLayoutHeader,
} from "./ui/boards-list-layout";
import { BoardItem } from "./compose/bord-item";
import { BoardCard } from "./compose/bord-card";
import { useToggleFavorite } from "./model/use-toggle-favorite";
import { BoardsListSidebar } from "./ui/boards-sidebar";

function BoardsListFavorite() {
  const boardsQuery = useBoardsList({
    isFavorite: true,
  });
  const toggleFavoriteMutation = useToggleFavorite();

  const [viewMode, setViewMode] = useState<ViewMode>("list");

  const boards = boardsQuery.boards.filter((board) => {
    return toggleFavoriteMutation.isOptimisticFavorite(board);
  });

  return (
    <BoardsListLayout
      header={
        <BoardsListLayoutHeader
          title="Избранные доски"
          description="Здесь вы можете проссматривать и управлять избранными досками"
          actions={<ViewModeToggle value={viewMode} onChange={setViewMode} />}
        />
      }
      sidebar={<BoardsListSidebar />}
    >
      <BoardsListLayoutContent
        isEmpty={boardsQuery.boards.length === 0}
        hasCursor={boardsQuery.hasNextPage}
        isPending={boardsQuery.isPending}
        isPendingNext={boardsQuery.isFetchingNextPage}
        cursorRef={boardsQuery.cursorRef}
        mode={viewMode}
        renderList={() => boards.map((board) => <BoardItem board={board} />)}
        renderCards={() => boards.map((board) => <BoardCard board={board} />)}
      />
    </BoardsListLayout>
  );
}

export const Component = BoardsListFavorite;
