import { diffPoints, type Point } from "../../domain/point";

export function Arrow({ start, end }: { start: Point; end: Point }) {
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
    <svg className="absolute left-0 top-0 pointer-events-none">
      <path
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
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
