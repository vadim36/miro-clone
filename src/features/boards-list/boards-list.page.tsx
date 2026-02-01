import { rqClient } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardFooter, CardHeader } from "@/shared/ui/kit/card";
import { useQueryClient } from "@tanstack/react-query";
import { href, Link } from "react-router-dom";
import { useBoardsList } from "./use-boards-list";

function BoardsListPage() {
  const queryClient = useQueryClient();
  const boardsQuery = useBoardsList({});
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
      <h1>Список досок</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          createBoardMutation.mutate({});
        }}
      >
        <label>
          Имя:
          <input name="name" type="text" />
        </label>
      </form>

      {boardsQuery.isPending ? (
        <h2 className="text-center py-10">Загрузка...</h2>
      ) : (
        <>
          <ul className="flex flex-col">
            {boardsQuery.boards.map((board) => {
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
    </>
  );
}

export const Component = BoardsListPage;
