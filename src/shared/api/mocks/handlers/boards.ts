import { HttpResponse } from "msw";
import type { ApiSchemas } from "../../";
import { http } from "../http";
import { verifyOrThrow } from "../session";

const boards: ApiSchemas["Board"][] = [
  {
    id: "board-1",
    name: "Marketing Campaign",
  },
  {
    id: "board-2",
    name: "Product Roadmap",
  },
];

export const boardsHandlers = [
  http.get("/boards", async (ctx) => {
    await verifyOrThrow(ctx.request);
    return HttpResponse.json(boards);
  }),
  http.post("/boards", async ({ request }) => {
    await verifyOrThrow(request);
    const { name } = await request.json();
    const newBoard: ApiSchemas["Board"] = {
      id: crypto.randomUUID(),
      name,
    };
    boards.push(newBoard);
    return HttpResponse.json(newBoard);
  }),
  http.delete("/boards/{boardId}", async ({ params, request }) => {
    await verifyOrThrow(request);
    const { boardId } = params;
    const index = boards.findIndex((board) => board.id === boardId);
    if (index === -1) {
      return HttpResponse.json({ code: "404", message: "Board not founded" });
    }
    boards.splice(index, 1);
    return HttpResponse.json({
      code: "201",
      message: "Board deleted successfully",
    });
  }),
];
