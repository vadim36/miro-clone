import { pointOnScreenToCanvas } from "@/features/board/domain/screen-to-canvas";
import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";

export function useMouseDown({
  setViewState,
  canvasRect,
  windowPositionModel,
}: ViewModelParams) {
  function handleOverlayMouseDown(
    e: React.MouseEvent<HTMLDivElement>,
    viewState: IdleViewState,
  ) {
    const point = pointOnScreenToCanvas(
      {
        x: e.clientX,
        y: e.clientY,
      },
      windowPositionModel.position,
      canvasRect,
    );

    setViewState({
      ...viewState,
      mouseDown: {
        type: "overlay",
        x: point.x,
        y: point.y,
        isRightClick: e.button === 2,
      },
    });
  }

  function handleNodeMouseDown(
    e: React.MouseEvent<HTMLButtonElement>,
    viewState: IdleViewState,
    nodeId: string,
  ) {
    const point = pointOnScreenToCanvas(
      {
        x: e.clientX,
        y: e.clientY,
      },
      windowPositionModel.position,
      canvasRect,
    );

    setViewState({
      ...viewState,
      mouseDown: {
        type: "node",
        x: point.x,
        y: point.y,
        nodeId,
        isRightClick: e.button === 2,
      },
    });
  }

  function getIsStickerMouseDown(viewState: IdleViewState, nodeId: string) {
    return (
      viewState.mouseDown?.type === "node" &&
      viewState.mouseDown.nodeId === nodeId
    );
  }

  function handleWindowMouseUp(viewState: IdleViewState) {
    setViewState({
      ...viewState,
      mouseDown: undefined,
    });
  }

  return {
    handleOverlayMouseDown,
    handleWindowMouseUp,
    handleNodeMouseDown,
    getIsStickerMouseDown,
  };
}
