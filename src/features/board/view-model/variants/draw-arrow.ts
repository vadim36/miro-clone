import { diffPoints, type Point } from "../../domain/point";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import { createRelativeBase } from "../decorator/resolve-relative";
import type { ViewModelParams } from "../view-model-params";
import type {
  ViewModel,
  ViewModelArrowNode,
  ViewModelNode,
} from "../view-model-type";
import { goToIdle } from "./idle";

export type DrawArrowViewState = {
  type: "draw-arrow";
  start: Point;
  end: Point;
  idStartRelativeTo?: string;
};

export function useDrawArrowViewModel({
  setViewState,
  nodesModel,
  windowPositionModel,
  canvasRect,
}: ViewModelParams) {
  function addArrow(viewState: DrawArrowViewState, idEndRelativeTo?: string) {
    const relativeBase = createRelativeBase(nodesModel.nodes);
    const newArrow: { start: Point; end: Point } = {
      start: viewState.idStartRelativeTo
        ? {
            ...diffPoints(
              relativeBase[viewState.idStartRelativeTo],
              viewState.start,
            ),
            idRelativeTo: viewState.idStartRelativeTo,
          }
        : viewState.start,
      end: idEndRelativeTo
        ? {
            ...diffPoints(relativeBase[idEndRelativeTo], viewState.end),
            idRelativeTo: idEndRelativeTo,
          }
        : viewState.end,
    };
    nodesModel.addArrow(newArrow);
  }

  return (viewState: DrawArrowViewState): ViewModel => {
    const drawingArrow: ViewModelArrowNode = {
      id: "drawing-arrow",
      type: "arrow" as const,
      start: viewState.start,
      end: viewState.end,
      noPointerEvents: true,
    };

    const newNodes: ViewModelNode[] = [...nodesModel.nodes, drawingArrow];

    return {
      nodes: newNodes.map((node) => {
        if (node.type === "sticker") {
          return {
            ...node,
            onMouseUp: () => addArrow(viewState, node.id),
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
        onMouseUp: () => addArrow(viewState),
      },
      window: {
        onMouseMove: (e) => {
          const currentPosition = pointOnScreenToCanvas(
            {
              x: e.clientX,
              y: e.clientY,
            },
            windowPositionModel.position,
            canvasRect,
          );

          setViewState({
            ...viewState,
            end: currentPosition,
          });
        },
        onMouseUp: () => {
          setViewState(goToIdle());
        },
      },
      actions: {
        addArrow: {
          isActive: true,
        },
      },
    };
  };
}

export function goToDrawArrow(
  start: Point,
  idStartRelativeTo?: string,
): DrawArrowViewState {
  return {
    type: "draw-arrow",
    start,
    end: start,
    idStartRelativeTo,
  };
}
