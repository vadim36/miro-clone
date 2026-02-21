import { type Selection } from "../../../domain/selection";
import type { ViewModelParams } from "../../view-model-params";
import type { ViewModel } from "../../view-model-type";
import { useDeleteSelected } from "./use-delete-selected";
import { useGoToAddSticker } from "./use-go-to-add-sticker";
import { useGoToEditSticker } from "./use-go-to-edit-sticker";
import { useGoToSelectionWindow } from "./use-go-to-selection-window";
import { useMouseDown } from "./use-mouse-down";
import { useSelection } from "./use-selection";

export type IdleViewState = {
  type: "idle";
  selectedIds: Set<string>;
  mouseDown?: {
    x: number;
    y: number;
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

  return (viewState: IdleViewState): ViewModel => {
    return {
      layout: {
        onKeyDown: (e) => {
          const { preventNext } = goToEditSticker.handleKeyDown(e, viewState);
          if (preventNext) return;
          goToAddSticker.handleKeyDown(e);
          deletionSelected.handleKeyDown(e, viewState);
        },
      },
      nodes: nodesModel.nodes.map((node) => ({
        ...node,
        isSelected: selection.isSelected(viewState, node.id),
        onClick: (e) => {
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
        onMouseMove: (e) =>
          goToSelectionWindow.handleWindowMouseMove(e, viewState),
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
