import { pointOnScreenToCanvas } from "@/features/board/domain/screen-to-canvas";
import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";

export function useMouseDown({ setViewState, canvasRect }: ViewModelParams) {
  function handleOverlayMouseDown(
    e: React.MouseEvent<HTMLDivElement>,
    viewState: IdleViewState,
  ) {
    const point = pointOnScreenToCanvas(
      {
        x: e.clientX,
        y: e.clientY,
      },
      canvasRect,
    );

    setViewState({
      ...viewState,
      mouseDown: {
        type: "overlay",
        x: point.x,
        y: point.y,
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
      canvasRect,
    );

    setViewState({
      ...viewState,
      mouseDown: {
        type: "node",
        x: point.x,
        y: point.y,
        nodeId,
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
