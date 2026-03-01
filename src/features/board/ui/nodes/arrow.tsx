import type { Ref } from "react";
import { diffPoints, type Point } from "../../domain/point";
import clsx from "clsx";

export function Arrow({
  start,
  end,
  ref,
  onClick,
  onMouseDown,
  onMouseUp,
  isSelected,
  noPointerEvents,
}: {
  start: Point;
  end: Point;
  ref?: Ref<SVGPathElement>;
  isSelected?: boolean;
  onClick?: (e: React.MouseEvent<SVGPathElement>) => void;
  onMouseDown?: (e: React.MouseEvent<SVGPathElement>) => void;
  onMouseUp?: (e: React.MouseEvent<SVGPathElement>) => void;
  noPointerEvents?: boolean;
}) {
  const vectorCoordinates = diffPoints(start, end);
  const ordinateAngle = Math.atan2(vectorCoordinates.y, vectorCoordinates.x);
  const radianeArrowRightAngle = ordinateAngle + Math.PI * (1 - 1 / 6);
  const radianeArrowLeftAngle = ordinateAngle - Math.PI * (1 - 1 / 6);
  const rightArrowVectorCoordinates = {
    ordinate: Math.cos(radianeArrowRightAngle) * 10,
    abciss: Math.sin(radianeArrowRightAngle) * 10,
  };
  const leftArrowVectorCoordinates = {
    ordinate: Math.cos(radianeArrowLeftAngle) * 10,
    abciss: Math.sin(radianeArrowLeftAngle) * 10,
  };

  return (
    <svg className="absolute left-0 top-0 pointer-events-none overflow-visible">
      <path
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        className={clsx(
          noPointerEvents ? "pointer-events-none" : "pointer-events-auto",
          isSelected && "fill-blue-500 stroke-2 stroke-blue-500",
        )}
        ref={ref}
        onClick={onClick}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        d={`
          M ${start.x} ${start.y} L ${end.x} ${end.y}
          M ${end.x} ${end.y} L ${end.x + rightArrowVectorCoordinates.ordinate} ${end.y + rightArrowVectorCoordinates.abciss}
          L ${end.x + -5 * Math.cos(ordinateAngle)} ${end.y + -5 * Math.sin(ordinateAngle)}
          L ${end.x + leftArrowVectorCoordinates.ordinate} ${end.y + leftArrowVectorCoordinates.abciss}
          L ${end.x} ${end.y}
        `}
      />
    </svg>
  );
}
