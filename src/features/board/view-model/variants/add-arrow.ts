import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel, ViewModelNode } from "../view-model-type";
import { goToDrawArrow } from "./draw-arrow";
import { goToIdle } from "./idle";

export type AddArrowViewState = {
  type: "add-arrow";
};

export function useAddArrowViewModel({
  setViewState,
  nodesModel,
  windowPositionModel,
  canvasRect,
}: ViewModelParams) {
  return (): ViewModel => ({
    nodes: nodesModel.nodes.map<ViewModelNode>((node) => {
      if (node.type === "sticker") {
        return {
          ...node,
          onMouseDown: (e) =>
            setViewState(
              goToDrawArrow(
                pointOnScreenToCanvas(
                  {
                    x: e.clientX,
                    y: e.clientY,
                  },
                  windowPositionModel.position,
                  canvasRect,
                ),
                node.id,
              ),
            ),
        };
      }

      return node;
    }),
    layout: {
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          setViewState(goToIdle());
        }
      },
    },
    overlay: {
      onClick: (e) =>
        setViewState(
          goToDrawArrow(
            pointOnScreenToCanvas(
              {
                x: e.clientX,
                y: e.clientY,
              },
              windowPositionModel.position,
              canvasRect,
            ),
          ),
        ),
    },
    actions: {
      addArrow: {
        isActive: true,
        onClick: () => setViewState(goToIdle()),
      },
    },
  });
}

export function goToAddArrow(): AddArrowViewState {
  return {
    type: "add-arrow",
  };
}
