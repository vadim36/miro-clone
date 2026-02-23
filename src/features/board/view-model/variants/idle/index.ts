import { type Selection } from "../../../domain/selection";
import type { ViewModelParams } from "../../view-model-params";
import type { ViewModel } from "../../view-model-type";
import { useDeleteSelected } from "./use-delete-selected";
import { useGoToAddSticker } from "./use-go-to-add-sticker";
import { useGoToEditSticker } from "./use-go-to-edit-sticker";
import { useGoToNodesDragging } from "./use-go-to-nodes-dragging";
import { useGoToSelectionWindow } from "./use-go-to-selection-window";
import { useGoToWindowDragging } from "./use-go-to-window-dragging";
import { useMouseDown } from "./use-mouse-down";
import { useSelection } from "./use-selection";

export type IdleViewState = {
  type: "idle";
  selectedIds: Set<string>;
  mouseDown?:
    | {
        type: "overlay";
        x: number;
        y: number;
        isRightClick: boolean;
      }
    | {
        type: "node";
        x: number;
        y: number;
        nodeId: string;
        isRightClick: boolean;
      };
};

export function useIdleViewModel(params: ViewModelParams) {
  const { nodesModel } = params;

  const selection = useSelection(params);
  const deletionSelected = useDeleteSelected(params);
  const goToEditSticker = useGoToEditSticker(params);
  const goToAddSticker = useGoToAddSticker(params);
  const mouseDown = useMouseDown(params);
  const goToSelectionWindow = useGoToSelectionWindow(params);
  const goToNodesDragging = useGoToNodesDragging(params);
  const goToWindowDragging = useGoToWindowDragging(params);

  return (viewState: IdleViewState): ViewModel => {
    return {
      layout: {
        onKeyDown: (e) => {
          goToAddSticker.handleKeyDown(e);
          deletionSelected.handleKeyDown(e, viewState);
        },
      },
      nodes: nodesModel.nodes.map((node) => ({
        ...node,
        isSelected: selection.isSelected(viewState, node.id),
        onMouseDown: (e) =>
          mouseDown.handleNodeMouseDown(e, viewState, node.id),
        onMouseUp: (e) => {
          if (!mouseDown.getIsStickerMouseDown(viewState, node.id)) return;

          const { preventNext } = goToEditSticker.handleNodeClick(
            e,
            viewState,
            node.id,
          );
          if (preventNext) return;

          selection.handleNodeClick(e, viewState, node.id);
        },
      })),
      overlay: {
        onMouseDown: (e) => {
          mouseDown.handleOverlayMouseDown(e, viewState);
        },
        onMouseUp: () => selection.handleOverlayMouseUp(viewState),
      },
      window: {
        onMouseMove: (e) => {
          goToNodesDragging.handleNodeMouseMove(e, viewState);
          goToSelectionWindow.handleWindowMouseMove(e, viewState);
          goToWindowDragging.handleMouseMove(e, viewState);
        },
        onMouseUp: () => mouseDown.handleWindowMouseUp(viewState),
      },
      actions: {
        addSticker: {
          isActive: false,
          onClick: () => goToAddSticker.handleActionButtonClick(),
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
