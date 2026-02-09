import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/shared/ui/kit/card";
import { href, Link } from "react-router-dom";

export function BoardsListCard({
  board,
  rightTopActions,
  bottomActions,
}: {
  board: {
    id: string;
    name: string;
    createdAt: string;
    lastOpenedAt: string;
  };
  rightTopActions?: React.ReactNode;
  bottomActions?: React.ReactNode;
}) {
  return (
    <Card className="relative">
      {rightTopActions && (
        <div className="absolute top-2 right-2">{rightTopActions}</div>
      )}
      <CardHeader>
        <Button
          asChild
          variant="link"
          className="text-xl font-medium text-left justify-start px-0 truncate"
        >
          <Link to={href(ROUTES.BOARD, { boardId: board.id })}>
            {board.name}
          </Link>
        </Button>
        <span className="text-gray-500 text-sm">
          Создано: {new Date(board.createdAt).toLocaleDateString()}
        </span>
        <span className="text-gray-500 text-sm">
          Последнее открытие
          {new Date(board.lastOpenedAt).toLocaleDateString()}
        </span>
      </CardHeader>
      {bottomActions && <CardFooter>{bottomActions}</CardFooter>}
    </Card>
  );
}
