import type { Point } from "../../domain/point";
import { createRectFromPoints, isPointInRect } from "../../domain/rect";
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
}: ViewModelParams) {
  return (selectionWindowViewState: SelectionWindowViewState): ViewModel => {
    const rect = createRectFromPoints(
      selectionWindowViewState.startPoint,
      selectionWindowViewState.endPoint,
    );

    return {
      selectionWindow: rect,
      nodes: nodesModel.nodes.map((node) => ({
        ...node,
        isSelected:
          isPointInRect(node, rect) ||
          selectionWindowViewState.initialSelectedIds.has(node.id),
      })),
      window: {
        onMouseUp: () => {
          const nodesIdsInRect = nodesModel.nodes
            .filter((node) => isPointInRect(node, rect))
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
