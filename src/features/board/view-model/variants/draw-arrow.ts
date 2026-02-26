import type { Point } from "../../domain/point";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel, ViewModelArrowNode } from "../view-model-type";
import { goToIdle } from "./idle";

export type DrawArrowViewState = {
  type: "draw-arrow";
  start: Point;
  end: Point;
};

export function useDrawArrowViewModel({
  setViewState,
  nodesModel,
  windowPositionModel,
  canvasRect,
}: ViewModelParams) {
  return (viewState: DrawArrowViewState): ViewModel => {
    const drawingArrow: ViewModelArrowNode = {
      id: "drawing-arrow",
      type: "arrow" as const,
      start: viewState.start,
      end: viewState.end,
    };

    const newNodes = [...nodesModel.nodes, drawingArrow];

    return {
      nodes: newNodes,
      layout: {
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            setViewState(goToIdle());
          }
        },
      },
      window: {
        onMouseMove: (e) => {
          const currentPosition = pointOnScreenToCanvas(
            {
              x: e.clientX,
              y: e.clientY,
            },
            windowPositionModel.position,
            canvasRect,
          );

          setViewState({
            ...viewState,
            end: currentPosition,
          });
        },
        onMouseUp: () => {
          nodesModel.addArrow(drawingArrow);
          setViewState(goToIdle());
        },
      },
      actions: {
        addArrow: {
          isActive: true,
        },
      },
    };
  };
}

export function goToDrawArrow(start: Point): DrawArrowViewState {
  return {
    type: "draw-arrow",
    start,
    end: start,
  };
}
