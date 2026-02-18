import { distanceFromPoints } from "../../domain/point";
import { pointOnScreenToCanvas } from "../../domain/screen-to-canvas";
import {
  selectItems,
  type Selection,
  type SelectionMode,
} from "../../domain/selection";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel } from "../view-model-type";
import { goToAddSticker } from "./add-sticker";
import { goToSelectionWindow } from "./selection-window";

export type IdleViewState = {
  type: "idle";
  selectedIds: Set<string>;
  mouseDown?: {
    x: number;
    y: number;
  };
};

export function useIdleViewModel({
  setViewState,
  nodesModel,
  canvasRect,
}: ViewModelParams) {
  function select(
    lastState: IdleViewState,
    ids: string[],
    selectionMode: SelectionMode,
  ) {
    setViewState({
      ...lastState,
      selectedIds: selectItems(lastState.selectedIds, [...ids], selectionMode),
    });
  }

  return (idleViewState: IdleViewState): ViewModel => {
    return {
      layout: {
        onKeyDown: (e) => {
          if (e.key === "s") {
            setViewState(goToAddSticker());
          }
        },
      },
      nodes: nodesModel.nodes.map((node) => ({
        ...node,
        isSelected: idleViewState.selectedIds.has(node.id),
        onClick: (e) => {
          if (e.ctrlKey || e.shiftKey) {
            select(idleViewState, [node.id], "toggle");
          } else {
            select(idleViewState, [node.id], "replace");
          }
        },
      })),
      overlay: {
        onMouseDown: (e) => {
          setViewState({
            ...idleViewState,
            mouseDown: pointOnScreenToCanvas(
              {
                x: e.clientX,
                y: e.clientY,
              },
              canvasRect,
            ),
          });
        },
        onMouseUp: () => {
          if (idleViewState.mouseDown) {
            setViewState({
              ...idleViewState,
              selectedIds: selectItems(
                idleViewState.selectedIds,
                [],
                "replace",
              ),
            });
          }
        },
      },
      window: {
        onMouseMove: (e) => {
          if (idleViewState.mouseDown) {
            const currentPoint = pointOnScreenToCanvas(
              {
                x: e.clientX,
                y: e.clientY,
              },
              canvasRect,
            );

            if (distanceFromPoints(idleViewState.mouseDown, currentPoint) > 5) {
              setViewState(
                goToSelectionWindow({
                  startPoint: idleViewState.mouseDown,
                  endPoint: currentPoint,
                  initialSelectedIds: e.shiftKey
                    ? idleViewState.selectedIds
                    : undefined,
                }),
              );
            }
          }
        },
        onMouseUp: () => {
          setViewState({
            ...idleViewState,
            mouseDown: undefined,
          });
        },
      },
      actions: {
        addSticker: {
          isActive: false,
          onClick: () => setViewState(goToAddSticker()),
        },
      },
    };
  };
}

export function goToIdle({
  selectedIds,
}: {
  selectedIds?: Selection;
} = {}): IdleViewState {
  return {
    type: "idle",
    selectedIds: selectedIds ?? new Set(),
  };
}
