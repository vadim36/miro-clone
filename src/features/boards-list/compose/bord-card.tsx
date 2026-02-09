import { Button } from "@/shared/ui/kit/button";
import { useDeleteBoard } from "../model/use-delete-board";
import { useToggleFavorite } from "../model/use-toggle-favorite";
import { BoardsFavoriteToggle } from "../ui/boards-favorite-toggle";
import { BoardsListCard } from "../ui/boards-list-card";
import { type ApiSchemas } from "@/shared/api";

export function BoardCard({ board }: { board: ApiSchemas["Board"] }) {
  const deleteBoardMutation = useDeleteBoard();
  const toggleFavoriteMutation = useToggleFavorite();

  return (
    <BoardsListCard
      key={board.id}
      board={board}
      rightTopActions={
        <BoardsFavoriteToggle
          toggle={() => toggleFavoriteMutation.toggle(board)}
          isFavorite={toggleFavoriteMutation.isOptimisticFavorite(board)}
        />
      }
      bottomActions={
        <Button
          variant="destructive"
          disabled={deleteBoardMutation.getIsPending(board.id)}
          onClick={() => deleteBoardMutation.deleteBoard(board.id)}
        >
          Удалить
        </Button>
      }
    />
  );
}
