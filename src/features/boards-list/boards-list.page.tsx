import { Button } from "@/shared/ui/kit/button";
import { useBoardsList } from "./model/use-boards-list";
import { useBoardsFilters } from "./model/use-boards-filters";
import { useDebouncedValue } from "@/shared/lib/react";
import { useCreateBoard } from "./model/use-create-board";
import {
  BoardsListLayoutHeader,
  BoardsListLayout,
  BoardsListLayoutFilters,
  BoardsListLayoutContent,
} from "./ui/boards-list-layout";
import { PlusIcon } from "lucide-react";
import { ViewModeToggle, type ViewMode } from "./ui/view-mode-toggle";
import { useState } from "react";
import { BoardsSortSelect } from "./ui/boards-sort-select";
import { BoardsSearchInput } from "./ui/boards-search-input";
import { BoardItem } from "./compose/bord-item";
import { BoardCard } from "./compose/bord-card";
import { BoardsListSidebar } from "./ui/boards-sidebar";
import {
  TemplatesGallery,
  TemplatesModal,
  useTemplatesModal,
} from "@/features/board-templates";

function BoardsListPage() {
  const boardsFilters = useBoardsFilters();
  const boardsQuery = useBoardsList({
    search: useDebouncedValue(boardsFilters.search, 500),
    sort: boardsFilters.sort,
  });
  const createBoardMutation = useCreateBoard();
  const templatesModal = useTemplatesModal();

  const [viewMode, setViewMode] = useState<ViewMode>("list");

  return (
    <>
      <TemplatesModal />
      <BoardsListLayout
        header={
          <BoardsListLayoutHeader
            title="Список досок"
            description="Здесь вы можете проссматривать и управлять вашими досками"
            actions={
              <>
                <Button variant="outline" onClick={() => templatesModal.open()}>
                  Выбрать шаблон
                </Button>
                <Button
                  disabled={createBoardMutation.isPending}
                  onClick={() => createBoardMutation.createBoard()}
                >
                  <PlusIcon />
                  Создать доску
                </Button>
              </>
            }
          />
        }
        filters={
          <BoardsListLayoutFilters
            sort={
              <BoardsSortSelect
                value={boardsFilters.sort}
                onValueChange={boardsFilters.setSort}
              />
            }
            actions={<ViewModeToggle value={viewMode} onChange={setViewMode} />}
            filters={
              <BoardsSearchInput
                value={boardsFilters.search}
                onChange={boardsFilters.setSearch}
              />
            }
          />
        }
        sidebar={<BoardsListSidebar />}
        templates={<TemplatesGallery />}
      >
        <BoardsListLayoutContent
          isEmpty={boardsQuery.boards.length === 0}
          hasCursor={boardsQuery.hasNextPage}
          isPending={boardsQuery.isPending}
          isPendingNext={boardsQuery.isFetchingNextPage}
          cursorRef={boardsQuery.cursorRef}
          mode={viewMode}
          renderList={() =>
            boardsQuery.boards.map((board) => <BoardItem board={board} />)
          }
          renderCards={() =>
            boardsQuery.boards.map((board) => <BoardCard board={board} />)
          }
        />
      </BoardsListLayout>
    </>
  );
}

export const Component = BoardsListPage;
