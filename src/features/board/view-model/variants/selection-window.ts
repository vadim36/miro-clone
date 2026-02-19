import type { Point } from "../../domain/point";
import {
  createRectFromDimensions,
  createRectFromPoints,
  isRectIntersecting,
  type Rect,
} from "../../domain/rect";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import { selectItems, type Selection } from "../../domain/selection";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel } from "../view-model-type";
import { goToIdle } from "./idle";

export type SelectionWindowViewState = {
  type: "selection-window";
  startPoint: Point;
  endPoint: Point;
  initialSelectedIds: Selection;
};

export function useSelectionWindowViewModel({
  setViewState,
  nodesModel,
  canvasRect,
  nodesDimensions,
}: ViewModelParams) {
  function getNodes(viewState: SelectionWindowViewState, rect: Rect) {
    return nodesModel.nodes.map((node) => {
      const nodeDimensions = nodesDimensions[node.id];
      const nodeRect = createRectFromDimensions(node, nodeDimensions);

      return {
        ...node,
        isSelected:
          isRectIntersecting(nodeRect, rect) ||
          viewState.initialSelectedIds.has(node.id),
      };
    });
  }

  return (selectionWindowViewState: SelectionWindowViewState): ViewModel => {
    const rect = createRectFromPoints(
      selectionWindowViewState.startPoint,
      selectionWindowViewState.endPoint,
    );
    const nodes = getNodes(selectionWindowViewState, rect);

    return {
      selectionWindow: rect,
      nodes,
      window: {
        onMouseUp: () => {
          const nodesIdsInRect = nodes
            .filter((node) => node.isSelected)
            .map((node) => node.id);

          setViewState(
            goToIdle({
              selectedIds: selectItems(
                selectionWindowViewState.initialSelectedIds,
                nodesIdsInRect,
                "add",
              ),
            }),
          );
        },
        onMouseMove: (e) => {
          const currentPoint = pointOnScreenToCanvas(
            {
              x: e.clientX,
              y: e.clientY,
            },
            canvasRect,
          );
          setViewState({
            ...selectionWindowViewState,
            endPoint: currentPoint,
          });
        },
      },
    };
  };
}

export function goToSelectionWindow({
  startPoint,
  endPoint,
  initialSelectedIds,
}: {
  startPoint: { x: number; y: number };
  endPoint: { x: number; y: number };
  initialSelectedIds?: Selection;
}): SelectionWindowViewState {
  return {
    type: "selection-window",
    startPoint,
    endPoint,
    initialSelectedIds: initialSelectedIds ?? new Set(),
  };
}
