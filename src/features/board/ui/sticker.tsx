import clsx from "clsx";
import type { Ref } from "react";

export function Sticker({
  text,
  x,
  y,
  onClick,
  selected,
  ref,
  id,
}: {
  text: string;
  x: number;
  y: number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  selected?: boolean;
  ref?: Ref<HTMLButtonElement>;
  id: string;
}) {
  return (
    <button
      data-id={id}
      className={clsx(
        "absolute bg-yellow-300 py-4 shadow-md rounded-xs",
        selected && "outline-2 outline-blue-500",
      )}
      style={{ transform: `translate(${x}px, ${y}px)` }}
      onClick={onClick}
      ref={ref}
    >
      {text}
    </button>
  );
}
