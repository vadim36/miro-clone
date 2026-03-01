import { resolveRelativePoint, type Point } from "../../domain/point";
import {
  createRectFromDimensions,
  createRectFromPoints,
  isRectIntersecting,
  type Rect,
} from "../../domain/rect";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import { selectItems, type Selection } from "../../domain/selection";
import { createRelativeBase } from "../decorator/resolve-relative";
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
  windowPositionModel,
}: ViewModelParams) {
  function getNodes(viewState: SelectionWindowViewState, rect: Rect) {
    const relativeBase = createRelativeBase(nodesModel.nodes);

    return nodesModel.nodes.map((node) => {
      const nodeDimensions = nodesDimensions[node.id];
      const nodeRect =
        node.type === "sticker"
          ? createRectFromDimensions(node, nodeDimensions)
          : createRectFromPoints(
              resolveRelativePoint(relativeBase, node.start),
              resolveRelativePoint(relativeBase, node.end),
            );

      return {
        ...node,
        isSelected:
          isRectIntersecting(nodeRect, rect) ||
          viewState.initialSelectedIds.has(node.id),
      };
    });
  }

  return (viewState: SelectionWindowViewState): ViewModel => {
    const rect = createRectFromPoints(viewState.startPoint, viewState.endPoint);
    const nodes = getNodes(viewState, rect);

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
                viewState.initialSelectedIds,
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
            windowPositionModel.position,
            canvasRect,
          );
          setViewState({
            ...viewState,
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
