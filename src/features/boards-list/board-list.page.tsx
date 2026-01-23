import { rqClient } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardFooter, CardHeader } from "@/shared/ui/kit/card";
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
      
      <ul className="flex flex-col">
        {boardsQuery.data?.map((board) => {
          return (
            <Card key={board.id}>
              <CardHeader>
                <Button asChild variant="link">
                  <Link to={href(ROUTES.BOARD, { boardId: board.id })}>
                    {board.name}
                  </Link>
                </Button>
              </CardHeader>
              <CardFooter>
                <Button
                  disabled={deleteBoardMutation.isPending}
                  onClick={() => {
                    deleteBoardMutation.mutate({
                      params: { path: { boardId: board.id } },
                    });
                  }}
                  variant="destructive"
                >
                  Delete
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </ul>
    </>
  );
}

export const Component = BoardsListPage;
