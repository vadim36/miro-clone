import { rqClient } from "@/shared/api";
import { useQueryClient } from "@tanstack/react-query";
import { startTransition, useOptimistic } from "react";

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  const [favorite, setFavorite] = useOptimistic<Record<string, boolean>>({});
  const updateFavoriteMutation = rqClient.useMutation(
    "put",
    "/boards/{boardId}/favourite",
    {
      onSettled: async () => {
        await queryClient.invalidateQueries(
          rqClient.queryOptions("get", "/boards"),
        );
      },
    },
  );

  function toggle(board: { id: string; isFavorite: boolean }) {
    startTransition(async () => {
      setFavorite((prev) => ({
        ...prev,
        [board.id]: !board.isFavorite,
      }));
      await updateFavoriteMutation.mutateAsync({
        params: { path: { boardId: board.id } },
        body: { isFavorite: !board.isFavorite },
      });
    });
  }

  function isOptimisticFavorite(board: { id: string; isFavorite: boolean }) {
    return favorite[board.id] ?? board.isFavorite;
  }

  return { toggle, isOptimisticFavorite };
}
