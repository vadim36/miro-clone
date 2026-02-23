import { addPoints, diffPoints, type Point } from "../../domain/point";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel, ViewModelNode } from "../view-model-type";
import { goToIdle } from "./idle";

export type NodesDraggingViewState = {
  type: "nodes-dragging";
  startPoint: Point;
  endPoint: Point;
  nodesIdsToMove: Set<string>;
};

export function useNodesDraggingViewModel({
  setViewState,
  nodesModel,
  canvasRect,
  windowPositionModel,
}: ViewModelParams) {
  function getNodes(viewState: NodesDraggingViewState) {
    return nodesModel.nodes.map<ViewModelNode>((node) => {
      if (viewState.nodesIdsToMove.has(node.id)) {
        const diff = diffPoints(viewState.startPoint, viewState.endPoint);

        return {
          ...node,
          ...addPoints(node, diff),
          isSelected: true,
        };
      }

      return node;
    });
  }

  return (viewState: NodesDraggingViewState): ViewModel => {
    const nodes = getNodes(viewState);

    return {
      nodes,
      window: {
        onMouseUp: () => {
          const nodesToMove = nodes.filter((node) =>
            viewState.nodesIdsToMove.has(node.id),
          );

          nodesModel.updateNodePosition(nodesToMove);

          setViewState(
            goToIdle({
              selectedIds: viewState.nodesIdsToMove,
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

export function goToNodesDragging({
  startPoint,
  endPoint,
  nodesIdsToMove,
}: {
  startPoint: { x: number; y: number };
  endPoint: { x: number; y: number };
  nodesIdsToMove: Set<string>;
}): NodesDraggingViewState {
  return {
    type: "nodes-dragging",
    startPoint,
    endPoint,
    nodesIdsToMove,
  };
}
