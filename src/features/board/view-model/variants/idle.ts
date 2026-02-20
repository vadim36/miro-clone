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
import { goToEditSticker } from "./edit-sticker";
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

  function deleteSelected(idleViewState: IdleViewState) {
    if (idleViewState.selectedIds.size > 0) {
      const ids = Array.from(idleViewState.selectedIds);
      nodesModel.deleteNodes(ids);
      setViewState({
        ...idleViewState,
        selectedIds: new Set(),
      });
    }
  }

  return (viewState: IdleViewState): ViewModel => {
    return {
      layout: {
        onKeyDown: (e) => {
          if (
            !e.altKey &&
            !e.shiftKey &&
            !e.metaKey &&
            !e.ctrlKey &&
            viewState.selectedIds.size === 1
          ) {
            const [id] = viewState.selectedIds.values();
            return setViewState(goToEditSticker(id));
          }

          if (e.key === "s") {
            setViewState(goToAddSticker());
          }

          if (e.key === "Delete" || e.key === "Bakspace") {
            deleteSelected(viewState);
          }
        },
      },
      nodes: nodesModel.nodes.map((node) => ({
        ...node,
        isSelected: viewState.selectedIds.has(node.id),
        onClick: (e) => {
          if (
            viewState.selectedIds.size === 1 &&
            viewState.selectedIds.has(node.id) &&
            !e.ctrlKey &&
            !e.shiftKey
          ) {
            return setViewState(goToEditSticker(node.id));
          }

          if (e.ctrlKey || e.shiftKey) {
            select(viewState, [node.id], "toggle");
          } else {
            select(viewState, [node.id], "replace");
          }
        },
      })),
      overlay: {
        onMouseDown: (e) => {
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
        },
        onMouseUp: () => {
          if (viewState.mouseDown) {
            setViewState({
              ...viewState,
              selectedIds: selectItems(viewState.selectedIds, [], "replace"),
            });
          }
        },
      },
      window: {
        onMouseMove: (e) => {
          if (viewState.mouseDown) {
            const currentPoint = pointOnScreenToCanvas(
              {
                x: e.clientX,
                y: e.clientY,
              },
              canvasRect,
            );

            if (distanceFromPoints(viewState.mouseDown, currentPoint) > 5) {
              setViewState(
                goToSelectionWindow({
                  startPoint: viewState.mouseDown,
                  endPoint: currentPoint,
                  initialSelectedIds: e.shiftKey
                    ? viewState.selectedIds
                    : undefined,
                }),
              );
            }
          }
        },
        onMouseUp: () => {
          setViewState({
            ...viewState,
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
