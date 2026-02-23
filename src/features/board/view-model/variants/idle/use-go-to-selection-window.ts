import { pointOnScreenToCanvas } from "@/features/board/domain/screen-to-canvas";
import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";
import { distanceFromPoints } from "@/features/board/domain/point";
import { goToSelectionWindow } from "../selection-window";

export function useGoToSelectionWindow({
  setViewState,
  canvasRect,
  windowPositionModel,
}: ViewModelParams) {
  function handleWindowMouseMove(e: MouseEvent, viewState: IdleViewState) {
    if (
      viewState.mouseDown &&
      viewState.mouseDown.type === "overlay" &&
      !viewState.mouseDown.isRightClick
    ) {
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
          goToSelectionWindow({
            startPoint: viewState.mouseDown,
            endPoint: currentPoint,
            initialSelectedIds: e.shiftKey ? viewState.selectedIds : undefined,
          }),
        );
      }
    }
  }

  return {
    handleWindowMouseMove,
  };
}
