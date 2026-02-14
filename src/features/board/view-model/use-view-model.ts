import { useState } from "react";
import { useAddStickerViewModel } from "./variants/add-sticker";
import { useIdleViewModel } from "./variants/idle";
import type { ViewModel } from "./view-model-type";
import type { ViewModelParams } from "./view-model-params";

export function useViewModel(params: ViewModelParams) {
  let viewModel: ViewModel;

  const addStickerViewModel = useAddStickerViewModel({ ...params });
  const idleViewModel = useIdleViewModel({ ...params });

  switch (params.viewStateModel.viewState.type) {
    case "add-sticker":
      viewModel = addStickerViewModel();
      break;
    case "idle":
      viewModel = idleViewModel(params.viewStateModel.viewState);
      break;
    default:
      throw new Error("Invalid view state");
  }

  return viewModel;
}

export type AddStickerViewState = {
  type: "add-sticker";
};

export type IdleViewState = {
  type: "idle";
  selectedIds: Set<string>;
};

type ViewState = AddStickerViewState | IdleViewState;

type SelectionMode = "replace" | "add" | "toggle";

export function useViewState() {
  const [viewState, setViewState] = useState<ViewState>({
    type: "idle",
    selectedIds: new Set(),
  });

  function goToIdle() {
    setViewState({
      type: "idle",
      selectedIds: new Set(),
    });
  }

  function selection(ids: string[], mode: SelectionMode) {
    setViewState((s) => {
      if (s.type === "idle") {
        return selectItems(s, ids, mode);
      }

      return s;
    });
  }

  function goToAddSticker() {
    setViewState({
      type: "add-sticker",
    });
  }

  return {
    viewState,
    selection,
    goToIdle,
    goToAddSticker,
  };
}

export type ViewStateModel = ReturnType<typeof useViewState>;

function selectItems(
  viewState: IdleViewState,
  ids: string[],
  mode: SelectionMode,
): IdleViewState {
  if (mode === "replace") {
    return {
      ...viewState,
      selectedIds: new Set(ids),
    };
  }

  if (mode === "add") {
    return {
      ...viewState,
      selectedIds: new Set(...viewState.selectedIds, ...ids),
    };
  }

  if (mode === "toggle") {
    const currentIds = new Set(viewState.selectedIds);
    const newIds = new Set(ids);

    const base = Array.from(viewState.selectedIds).filter(
      (id) => !newIds.has(id),
    );
    const added = ids.filter((id) => !currentIds.has(id));

    return {
      ...viewState,
      selectedIds: new Set([...base, ...added]),
    };
  }

  return viewState;
}
