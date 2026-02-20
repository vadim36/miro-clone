import clsx from "clsx";
import type { Ref } from "react";

export function Sticker({
  text,
  x,
  y,
  onClick,
  isSelected,
  ref,
  id,
  isEditing,
  onTextChange,
}: {
  text: string;
  x: number;
  y: number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  isSelected?: boolean;
  ref?: Ref<HTMLButtonElement>;
  id: string;
  isEditing?: boolean;
  onTextChange?: (text: string) => void;
}) {
  return (
    <button
      data-id={id}
      className={clsx(
        "absolute bg-yellow-300 py-4 shadow-md rounded-xs",
        isSelected && "outline-2 outline-blue-500",
      )}
      style={{ transform: `translate(${x}px, ${y}px)` }}
      onClick={onClick}
      ref={ref}
    >
      {isEditing ? (
        <input
          value={text}
          className="size-full"
          autoFocus
          onChange={(e) => onTextChange?.(e.target.value)}
        />
      ) : (
        text
      )}
    </button>
  );
}
