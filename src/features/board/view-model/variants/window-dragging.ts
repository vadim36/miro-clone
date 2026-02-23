import { addPoints, diffPoints, type Point } from "../../domain/point";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel } from "../view-model-type";
import { goToIdle } from "./idle";

export type WindowDraggingViewState = {
  type: "window-dragging";
  startPoint: Point;
  endPoint: Point;
};

export function useWindowDraggingViewModel({
  setViewState,
  nodesModel,
  canvasRect,
  windowPositionModel,
}: ViewModelParams) {
  return (viewState: WindowDraggingViewState): ViewModel => {
    const diff = diffPoints(viewState.startPoint, viewState.endPoint);
    return {
      nodes: nodesModel.nodes,
      windowPosition: {
        ...addPoints(windowPositionModel.position, diff),
        zoom: windowPositionModel.position.zoom,
      },
      window: {
        onMouseUp: () => {
          windowPositionModel.setPosition({
            ...addPoints(windowPositionModel.position, diff),
            zoom: windowPositionModel.position.zoom,
          });

          setViewState(goToIdle());
        },
        onMouseMove: (e) => {
          const currentPoint = pointOnScreenToCanvas(
            {
              x: e.clientX,
              y: e.clientY,
            },
            windowPositionModel.position,
            canvasRect,
          );

          setViewState({
            ...viewState,
            endPoint: currentPoint,
          });
        },
      },
    };
  };
}

export function goToWindowDragging({
  startPoint,
  endPoint,
}: {
  startPoint: { x: number; y: number };
  endPoint: { x: number; y: number };
}): WindowDraggingViewState {
  return {
    type: "window-dragging",
    startPoint,
    endPoint,
  };
}
