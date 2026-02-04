import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardFooter, CardHeader } from "@/shared/ui/kit/card";
import { href, Link } from "react-router-dom";
import { useBoardsList, type BoardsListSortType } from "./use-boards-list";
import { useBoardsFilters } from "./use-boards-filters";
import { Label } from "@/shared/ui/kit/label";
import { Input } from "@/shared/ui/kit/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import { useDebouncedValue } from "@/shared/lib/react";
import { useCreateBoard } from "./use-create-board";
import { useDeleteBoard } from "./use-delete-board";
import { Switch } from "@/shared/ui/kit/switch";
import { useToggleFavorite } from "./use-toggle-favorite";

function BoardsListPage() {
  const boardsFilters = useBoardsFilters();
  const boardsQuery = useBoardsList({
    search: useDebouncedValue(boardsFilters.search, 500),
    sort: boardsFilters.sort,
  });

  const createBoardMutation = useCreateBoard();
  const deleteBoardMutation = useDeleteBoard();
  const updateFavoriteMutation = useToggleFavorite();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Список досок</h1>

      <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-3">
          <Label htmlFor="search" className="mb-2">
            Поиск
          </Label>
          <Input
            id="search"
            placeholder="Введите название доски..."
            value={boardsFilters.search}
            onChange={(e) => boardsFilters.setSearch(e.target.value)}
            className="w-full"
          />
        </div>

        <div>
          <Label htmlFor="sort" className="mb-2">
            Сортировка
          </Label>
          <Select
            value={boardsFilters.sort}
            onValueChange={(value) =>
              boardsFilters.setSort(value as BoardsListSortType)
            }
          >
            <SelectTrigger id="sort">
              <SelectValue placeholder="Сортировка..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lastOpenedAt">По дате открытия</SelectItem>
              <SelectItem value="createdAt">По дате создания</SelectItem>
              <SelectItem value="updatedAt">По дате обновления</SelectItem>
              <SelectItem value="name">По имени</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        disabled={createBoardMutation.isPending}
        onClick={() => createBoardMutation.createBoard()}
        className="mb-5"
      >
        Создать доску
      </Button>

      {boardsQuery.isPending ? (
        <h2 className="text-center py-10">Загрузка...</h2>
      ) : (
        <>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boardsQuery.boards.map((board) => {
              return (
                <Card key={board.id}>
                  <div className="flex justify-end p-2 gap-3">
                    {board.isFavorite && (
                      <span className="text-sm text-gray-600">В избранном</span>
                    )}
                    <Switch
                      checked={updateFavoriteMutation.isOptimisticFavorite(
                        board,
                      )}
                      onCheckedChange={() =>
                        updateFavoriteMutation.toggle(board)
                      }
                    />
                  </div>
                  <CardHeader>
                    <Button asChild variant="link">
                      <Link to={href(ROUTES.BOARD, { boardId: board.id })}>
                        {board.name}
                      </Link>
                    </Button>
                  </CardHeader>
                  <CardFooter>
                    <Button
                      disabled={deleteBoardMutation.getIsPending(board.id)}
                      onClick={() => deleteBoardMutation.deleteBoard(board.id)}
                      variant="destructive"
                    >
                      Удалить
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </ul>

          {boardsQuery.boards.length === 0 && (
            <h2 className="text-center py-10">Доски не найдены</h2>
          )}

          {boardsQuery.hasNextPage && (
            <div ref={boardsQuery.cursorRef} className="py-8 text-center">
              {boardsQuery.isFetchingNextPage &&
                "Загрузка допольнительных досок..."}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export const Component = BoardsListPage;
