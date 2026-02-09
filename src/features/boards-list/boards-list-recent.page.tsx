import { useState } from "react";
import { useBoardsList } from "./model/use-boards-list";
import {
  BoardsLayoutContentGroups,
  BoardsListLayout,
  BoardsListLayoutCards,
  BoardsListLayoutContent,
  BoardsListLayoutHeader,
  BoardsListLayoutList,
} from "./ui/boards-list-layout";
import { ViewModeToggle, type ViewMode } from "./ui/view-mode-toggle";
import { useRecentGroups } from "./model/use-recent-groups";
import { BoardItem } from "./compose/bord-item";
import { BoardCard } from "./compose/bord-card";
import { BoardsListSidebar } from "./ui/boards-sidebar";

function BoardsListRecent() {
  const boardsQuery = useBoardsList({
    sort: "lastOpenedAt",
  });
  const recentGroups = useRecentGroups(boardsQuery.boards);
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  return (
    <BoardsListLayout
      header={
        <BoardsListLayoutHeader
          title="Последние доски"
          description="Здесь вы можете проссматривать и управлять своими последними досками"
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
      >
        <BoardsLayoutContentGroups
          groups={recentGroups.map((group) => ({
            title: group.title,
            items: {
              list: (
                <BoardsListLayoutList>
                  {group.items.map((board) => (
                    <BoardItem board={board} />
                  ))}
                </BoardsListLayoutList>
              ),
              cards: (
                <BoardsListLayoutCards>
                  {group.items.map((board) => (
                    <BoardCard board={board} />
                  ))}
                </BoardsListLayoutCards>
              ),
            }[viewMode],
          }))}
        />
      </BoardsListLayoutContent>
    </BoardsListLayout>
  );
}

export const Component = BoardsListRecent;
