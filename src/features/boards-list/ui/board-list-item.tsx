import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/ui/kit/dropdown-menu";
import { MoreHorizontalIcon } from "lucide-react";
import { href, Link } from "react-router-dom";

export function BoardListItem({
  board,
  rightActions,
  menuActions,
}: {
  board: {
    id: string;
    name: string;
    createdAt: string;
    lastOpenedAt: string;
  };
  rightActions?: React.ReactNode;
  menuActions?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 p-4 border-b last:border-b-0">
      <div className="flex-grow">
        <Button
          asChild
          variant="link"
          className="text-lg font-medium truncate px-0"
        >
          <Link to={href(ROUTES.BOARD, { boardId: board.id })}>
            {board.name}
          </Link>
        </Button>
        <div className="flex gap-4 text-gray-500 text-sm">
          <span>Создано: {new Date(board.createdAt).toLocaleDateString()}</span>
          <span>
            Последнее открытие:{" "}
            {new Date(board.lastOpenedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {rightActions}
        {menuActions && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontalIcon className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">{menuActions}</DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  );
}
