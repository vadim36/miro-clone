import type { ViewModelParams } from "../view-model-params";
import type { ViewModel } from "../view-model-type";
import { goToIdle } from "./idle";

export type AddArrowViewState = {
  type: "add-arrow";
};

export function useAddArrowViewModel({
  setViewState,
  nodesModel,
}: ViewModelParams) {
  return (): ViewModel => ({
    nodes: nodesModel.nodes,
    layout: {
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          setViewState(goToIdle());
        }
      },
    },
    canvas: {
      onClick: (e) => {},
    },
    actions: {
      addArrow: {
        isActive: true,
        onClick: () => setViewState(goToIdle()),
      },
    },
  });
}

export function goToAddArrow(): AddArrowViewState {
  return {
    type: "add-arrow",
  };
}
