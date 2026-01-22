import { rqClient } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { useQueryClient } from "@tanstack/react-query";
import { href, Link } from "react-router-dom";

function BoardsListPage() {
  const queryClient = useQueryClient();
  const boardsQuery = rqClient.useQuery("get", "/boards");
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
  const createBoardMutation = rqClient.useMutation("post", "/boards", {
    onSettled: async () =>
      await queryClient.invalidateQueries(
        rqClient.queryOptions("get", "/boards"),
      ),
  });

  return (
    <>
      <h1>Boards List</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.target as HTMLFormElement);
          createBoardMutation.mutate({
            body: { name: formData.get("name") as string },
          });
        }}
      >
        <label>
          Name:
          <input name="name" type="text" />
        </label>
      </form>

      {boardsQuery.data?.map((board) => {
        return (
          <div>
            <Link to={href(ROUTES.BOARD, { boardId: board.id })}>
              {board.name}
            </Link>
            <button
              disabled={deleteBoardMutation.isPending}
              onClick={() => {
                deleteBoardMutation.mutate({
                  params: { path: { boardId: board.id } },
                });
              }}
            >
              Delete
            </button>
          </div>
        );
      })}
    </>
  );
}

export const Component = BoardsListPage;
