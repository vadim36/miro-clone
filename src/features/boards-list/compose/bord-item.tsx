import type { ApiSchemas } from "@/shared/api";
import { BoardListItem } from "../ui/board-list-item";
import { useDeleteBoard } from "../model/use-delete-board";
import { useToggleFavorite } from "../model/use-toggle-favorite";
import { BoardsFavoriteToggle } from "../ui/boards-favorite-toggle";
import { DropdownMenuItem } from "@/shared/ui/kit/dropdown-menu";

export function BoardItem({ board }: { board: ApiSchemas["Board"] }) {
  const deleteBoardMutation = useDeleteBoard();
  const toggleFavoriteMutation = useToggleFavorite();

  return (
    <BoardListItem
      key={board.id}
      board={board}
      rightActions={
        <BoardsFavoriteToggle
          toggle={() => toggleFavoriteMutation.toggle(board)}
          isFavorite={toggleFavoriteMutation.isOptimisticFavorite(board)}
        />
      }
      menuActions={
        <DropdownMenuItem
          variant="destructive"
          disabled={deleteBoardMutation.getIsPending(board.id)}
          onClick={() => deleteBoardMutation.deleteBoard(board.id)}
        >
          Удалить
        </DropdownMenuItem>
      }
    />
  );
}
