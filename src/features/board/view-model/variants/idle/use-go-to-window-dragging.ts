import { pointOnScreenToCanvas } from "@/features/board/domain/screen-to-canvas";
import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";
import { distanceFromPoints } from "@/features/board/domain/point";
import { goToWindowDragging } from "../window-dragging";

export function useGoToWindowDragging({
  setViewState,
  canvasRect,
  windowPositionModel,
}: ViewModelParams) {
  function handleMouseMove(e: MouseEvent, viewState: IdleViewState) {
    if (viewState.mouseDown && viewState.mouseDown.isRightClick) {
      const currentPoint = pointOnScreenToCanvas(
        {
          x: e.clientX,
          y: e.clientY,
        },
        windowPositionModel.position,
        canvasRect,
      );

      if (distanceFromPoints(viewState.mouseDown, currentPoint) > 5) {
        setViewState(
          goToWindowDragging({
            startPoint: viewState.mouseDown,
            endPoint: currentPoint,
          }),
        );
      }
    }
  }

  return {
    handleMouseMove,
  };
}
