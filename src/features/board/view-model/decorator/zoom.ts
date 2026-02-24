import { diffPoints } from "../../domain/point";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel } from "../view-model-type";

export function useZoomDecorator({
  windowPositionModel,
  canvasRect,
}: ViewModelParams) {
  return (viewModel: ViewModel): ViewModel => ({
    ...viewModel,
    window: {
      ...viewModel.window,
      onMouseWheel: (e) => {
        viewModel.window?.onMouseWheel?.(e);
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        const currentMousePoint = pointOnScreenToCanvas(
          {
            x: e.clientX,
            y: e.clientY,
          },
          windowPositionModel.position,
          canvasRect,
        );

        const newZoom = windowPositionModel.position.zoom * delta;
        const newMousePoint = pointOnScreenToCanvas(
          {
            x: e.clientX,
            y: e.clientY,
          },
          {
            ...windowPositionModel.position,
            zoom: newZoom,
          },
          canvasRect,
        );

        const mouseDiff = diffPoints(currentMousePoint, newMousePoint);

        windowPositionModel.setPosition({
          ...diffPoints(mouseDiff, windowPositionModel.position),
          zoom: newZoom,
        });
      },
    },
  });
}
