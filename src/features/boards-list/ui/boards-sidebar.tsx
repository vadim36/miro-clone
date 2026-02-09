import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import { ClockIcon, LayoutGridIcon, StarIcon } from "lucide-react";
import { Link } from "react-router-dom";

export function BoardsListSidebar() {
  return (
    <aside className="flex md:flex-col md:items-start gap-3 w-3xs items-center">
      <span className="text-gray-500 text-sm font-medium px-2">Навигация</span>
      <Button variant="ghost">
        <Link to={ROUTES.BOARDS}>
          <LayoutGridIcon className="size-4 inline mr-2" />
          Все доски
        </Link>
      </Button>
      <Button variant="ghost">
        <Link to={ROUTES.FAVORITE_BOARDS}>
          <StarIcon className="size-4 inline mr-2" />
          Избранное
        </Link>
      </Button>
      <Button variant="ghost">
        <Link to={ROUTES.RECENT_BOARDS}>
          <ClockIcon className="size-4 inline mr-2" />
          Недавнее
        </Link>
      </Button>
    </aside>
  );
}
