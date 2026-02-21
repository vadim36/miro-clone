import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";
import {
  selectItems,
  type SelectionMode,
} from "@/features/board/domain/selection";

export function useSelection({ setViewState }: ViewModelParams) {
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

  function handleNodeClick(
    e: React.MouseEvent<HTMLButtonElement>,
    viewState: IdleViewState,
    nodeId: string,
  ) {
    if (e.ctrlKey || e.shiftKey) {
      select(viewState, [nodeId], "toggle");
    } else {
      select(viewState, [nodeId], "replace");
    }
  }

  function handleOverlayMouseUp(viewState: IdleViewState) {
    if (viewState.mouseDown) {
      setViewState({
        ...viewState,
        selectedIds: selectItems(viewState.selectedIds, [], "replace"),
      });
    }
  }

  function isSelected(viewState: IdleViewState, nodeId: string) {
    return viewState.selectedIds.has(nodeId);
  }

  return {
    isSelected,
    handleNodeClick,
    handleOverlayMouseUp,
  };
}
