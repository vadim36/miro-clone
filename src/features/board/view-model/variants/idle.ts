import type { IdleViewState } from "../use-view-model";
import type { ViewModelParams } from "../view-model-params";
import type { ViewModel } from "../view-model-type";

export function useIdleViewModel({
  viewStateModel,
  nodesModel,
}: ViewModelParams) {
  return (idleViewState: IdleViewState): ViewModel => {
    return {
      layout: {
        onKeyDown: (e) => {
          if (e.key === "s") {
            viewStateModel.goToAddSticker();
          }
        },
      },
      nodes: nodesModel.nodes.map((node) => ({
        ...node,
        isSelected: idleViewState.selectedIds.has(node.id),
        onClick: (e) => {
          if (e.ctrlKey || e.shiftKey) {
            viewStateModel.selection([node.id], "toggle");
          } else {
            viewStateModel.selection([node.id], "replace");
          }
        },
      })),
      overlay: {
        onClick: () => {
          viewStateModel.selection([], "replace");
        },
      },
      actions: {
        addSticker: {
          isActive: false,
          onClick: () => viewStateModel.goToAddSticker(),
        },
      },
    };
  };
}
