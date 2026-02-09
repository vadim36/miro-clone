import { rqClient } from "@/shared/api";
import { useQueryClient } from "@tanstack/react-query";

export function useDeleteBoard() {
  const queryClient = useQueryClient();

  const deleteBoardMutation = rqClient.useMutation(
    "delete",
    "/boards/{boardId}",
    {
      onSettled: async () =>
        await queryClient.invalidateQueries(
          rqClient.queryOptions("get", "/boards"),
        ),
    },
  );

  return {
    deleteBoard: (id: string) =>
      deleteBoardMutation.mutate({ params: { path: { boardId: id } } }),
    getIsPending: (boardId: string) => {
      return (
        deleteBoardMutation.isPending &&
        deleteBoardMutation.variables?.params.path?.boardId === boardId
      );
    },
  };
}
