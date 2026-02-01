import { HttpResponse } from "msw";
import type { ApiSchemas } from "../../";
import { http } from "../http";
import { verifyOrThrow } from "../session";
import { generateBoards, generateNewBoard } from "../generateBoards";

const boards: ApiSchemas["Board"][] = generateBoards(1000);

const BoardListSort = {
  createdAt: "createdAt",
  updatedAt: "updatedAt",
  lastOpenedAt: "lastOpenedAt",
  name: "name",
} as const;
type BoardsListSortType = (typeof BoardListSort)[keyof typeof BoardListSort];

export const boardsHandlers = [
  http.get("/boards", async (ctx) => {
    await verifyOrThrow(ctx.request);

    const url = new URL(ctx.request.url);
    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 10);
    const search = url.searchParams.get("search");
    const sort: BoardsListSortType | null = url.searchParams.get(
      "sort",
    ) as BoardsListSortType;
    const isFavorite = url.searchParams.get("isFavorite");
    let filteredBoards = [...boards];

    if (search) {
      filteredBoards = filteredBoards.filter((board) =>
        board.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (isFavorite) {
      filteredBoards = filteredBoards.filter((board) => board.isFavorite);
    }

    if (sort) {
      filteredBoards.sort((a, b) => {
        if (sort === BoardListSort.name) {
          return a.name.localeCompare(b.name);
        }

        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedFilteredBoards = filteredBoards.slice(startIndex, endIndex);

    return HttpResponse.json({
      list: paginatedFilteredBoards,
      total: boards.length,
      totalPages: Math.floor(boards.length / limit),
    });
  }),
  http.post("/boards", async ({ request }) => {
    await verifyOrThrow(request);
    const newBoard = generateNewBoard();
    boards.push(newBoard);
    return HttpResponse.json(newBoard);
  }),
  http.get("/boards/{boardId}", async ({ request, params }) => {
    await verifyOrThrow(request);
    const { boardId } = params;
    const board = boards.find((board) => board.id === boardId);
    if (board === undefined) {
      return HttpResponse.json(
        { code: "NOT_FOUNDED", message: "Board not founded" },
        { status: 404 },
      );
    }
    return HttpResponse.json(board);
  }),
  http.delete("/boards/{boardId}", async ({ params, request }) => {
    await verifyOrThrow(request);
    const { boardId } = params;
    const index = boards.findIndex((board) => board.id === boardId);
    if (index === -1) {
      return HttpResponse.json(
        { code: "NOT_FOUNDED", message: "Board not founded" },
        { status: 404 },
      );
    }
    boards.splice(index, 1);
    return HttpResponse.json({
      code: "201",
      message: "Board deleted successfully",
    });
  }),
  http.put("/boards/{boardId}/rename", async ({ request, params }) => {
    await verifyOrThrow(request);
    const { boardId } = params;
    const { name } = await request.json();
    const index = boards.findIndex((board) => board.id === boardId);
    if (index === -1) {
      return HttpResponse.json(
        { code: "NOT_FOUNDED", message: "Board not founded" },
        { status: 404 },
      );
    }
    boards[index].name = name;
    boards[index].updatedAt = new Date().toISOString();
    return HttpResponse.json(boards[index], { status: 201 });
  }),
  http.put("/boards/{boardId}/favourite", async ({ request, params }) => {
    await verifyOrThrow(request);
    const { boardId } = params;
    const { isFavorite } = await request.json();
    const index = boards.findIndex((board) => board.id === boardId);
    if (index === -1) {
      return HttpResponse.json(
        { code: "NOT_FOUNDED", message: "Board not founded" },
        { status: 404 },
      );
    }
    boards[index].isFavorite = isFavorite;
    boards[index].updatedAt = new Date().toISOString();
    return HttpResponse.json(boards[index], { status: 201 });
  }),
];
