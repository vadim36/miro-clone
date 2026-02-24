import clsx from "clsx";
import { useLayoutEffect, useRef, useState, type Ref } from "react";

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
  onMouseDown,
  onMouseUp,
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
  onMouseDown?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseUp?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      data-id={id}
      className={clsx(
        "absolute bg-yellow-300 py-4 shadow-md rounded-xs text-left",
        isSelected && "outline-2 outline-blue-500",
      )}
      style={{ transform: `translate(${x}px, ${y}px)` }}
      onClick={onClick}
      ref={ref}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
    >
      <TextAreaAutoSize
        isEditing={isEditing ?? false}
        value={text}
        onChange={(value) => onTextChange?.(value)}
      />
    </button>
  );
}

function TextAreaAutoSize({
  value,
  onChange,
  isEditing,
}: {
  value: string;
  onChange?: (value: string) => void;
  isEditing: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const { scrollWidth, clientHeight } = ref.current;
    setHeight(clientHeight);
    setWidth(scrollWidth);
  }, [value]);

  return (
    <div className="relative">
      <div
        ref={ref}
        className={clsx("whitespace-pre-wrap", isEditing && "opacity-0")}
      >
        {value}
      </div>
      {isEditing && (
        <textarea
          className="absolute left-0 top-0 resize-none overflow-hidden focus:outline-none"
          value={value}
          autoFocus
          onChange={(e) => onChange?.(e.target.value)}
          style={{ width: width + 2, height: height + 2 }}
        />
      )}
    </div>
  );
}
