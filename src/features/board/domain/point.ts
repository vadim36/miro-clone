export type Point = {
  x: number;
  y: number;
  idRelativeTo?: string;
};

export type RelativePoint = Point & {
  idRelativeTo: string;
};

export function distanceFromPoints(point1: Point, point2: Point) {
  return Math.sqrt((point2.x - point1.x) ** 2 + (point2.y - point1.y) ** 2);
}

export function diffPoints(point1: Point, point2: Point): Point {
  return {
    x: point2.x - point1.x,
    y: point2.y - point1.y,
  };
}

export function addPoints(point1: Point, point2: Point): Point {
  return {
    x: point1.x + point2.x,
    y: point1.y + point2.y,
  };
}

export type RelativeBase = Record<string, Point>;

export function resolveRelativePoint(base: RelativeBase, point: Point): Point {
  let relativeTo = point.idRelativeTo;
  let resultPoint = point;

  if (relativeTo) {
    const basePoint = base[relativeTo];

    if (basePoint) {
      resultPoint = addPoints(basePoint, resultPoint);
    }

    relativeTo = basePoint?.idRelativeTo;
  }

  return resultPoint;
}

export function isRelativePoint(point: Point): point is RelativePoint {
  return "idRelativeTo" in point;
}
