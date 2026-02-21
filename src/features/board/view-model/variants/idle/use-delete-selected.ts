import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";

export function useDeleteSelected({
  setViewState,
  nodesModel,
}: ViewModelParams) {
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

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLDivElement>,
    viewState: IdleViewState,
  ) {
    if (e.key === "Delete" || e.key === "Bakspace") {
      deleteSelected(viewState);
    }
  }

  return {
    handleKeyDown,
  };
}
