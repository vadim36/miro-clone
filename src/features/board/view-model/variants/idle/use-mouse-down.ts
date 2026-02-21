import { pointOnScreenToCanvas } from "@/features/board/domain/screen-to-canvas";
import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";

export function useMouseDown({ setViewState, canvasRect }: ViewModelParams) {
  function handleOverlayMouseDown(
    e: React.MouseEvent<HTMLDivElement>,
    viewState: IdleViewState,
  ) {
    setViewState({
      ...viewState,
      mouseDown: pointOnScreenToCanvas(
        {
          x: e.clientX,
          y: e.clientY,
        },
        canvasRect,
      ),
    });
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
  };
}
