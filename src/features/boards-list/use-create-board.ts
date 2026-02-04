import { rqClient } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { useQueryClient } from "@tanstack/react-query";
import { href, useNavigate } from "react-router-dom";

export function useCreateBoard() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const createBoardMutation = rqClient.useMutation("post", "/boards", {
    onSettled: async () =>
      await queryClient.invalidateQueries(
        rqClient.queryOptions("get", "/boards"),
      ),
    onSuccess: (data) => navigate(href(ROUTES.BOARD, { boardId: data.id })),
  });

  return {
    createBoard: () => createBoardMutation.mutate({}),
    isPending: createBoardMutation.isPending,
  };
}
