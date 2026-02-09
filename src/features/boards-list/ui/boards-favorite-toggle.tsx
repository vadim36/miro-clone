import { cn } from "@/shared/lib/css";
import { StarIcon } from "lucide-react";

export function BoardsFavoriteToggle({
  toggle,
  isFavorite,
}: {
  toggle: () => void;
  isFavorite: boolean;
}) {
  return (
    <button
      onClick={() => toggle()}
      className="p-1 rounded-full hover:bg-gray-100 transition-colors"
    >
      <StarIcon
        className={cn(
          "size-5",
          isFavorite ? "fill-yellow-400 text-yellow-400" : "text-gray-400",
        )}
      />
    </button>
  );
}
