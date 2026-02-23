import { pointOnScreenToCanvas } from "@/features/board/domain/screen-to-canvas";
import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";
import { distanceFromPoints } from "@/features/board/domain/point";
import { goToNodesDragging } from "../nodes-dragging";

export function useGoToNodesDragging({
  setViewState,
  canvasRect,
  windowPositionModel,
}: ViewModelParams) {
  function handleNodeMouseMove(e: MouseEvent, viewState: IdleViewState) {
    if (
      viewState.mouseDown &&
      viewState.mouseDown.type === "node" &&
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
          goToNodesDragging({
            startPoint: viewState.mouseDown,
            endPoint: currentPoint,
            nodesIdsToMove: new Set([
              ...viewState.selectedIds,
              viewState.mouseDown.nodeId,
            ]),
          }),
        );
      }
    }
  }

  return {
    handleNodeMouseMove,
  };
}
