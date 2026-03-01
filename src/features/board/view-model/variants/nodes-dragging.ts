import {
  addPoints,
  diffPoints,
  isRelativePoint,
  type Point,
} from "../../domain/point";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel } from "../view-model-type";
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
    return nodesModel.nodes.map((node) => {
      if (viewState.nodesIdsToMove.has(node.id)) {
        const diff = diffPoints(viewState.startPoint, viewState.endPoint);

        if (node.type === "arrow") {
          return {
            ...node,
            start: isRelativePoint(node.start)
              ? node.start
              : addPoints(node.start, diff),
            end: isRelativePoint(node.end)
              ? node.end
              : addPoints(node.end, diff),
            isSelected: true,
          };
        }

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
          const nodesToMove = nodes
            .filter((node) => viewState.nodesIdsToMove.has(node.id))
            .flatMap((node) => {
              if (node.type === "arrow") {
                return [
                  {
                    id: node.id,
                    type: "start" as const,
                    point: node.start,
                  },
                  {
                    id: node.id,
                    type: "end" as const,
                    point: node.end,
                  },
                ];
              }

              return [
                {
                  id: node.id,
                  point: {
                    x: node.x,
                    y: node.y,
                  },
                },
              ];
            });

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
