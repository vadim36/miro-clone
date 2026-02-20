import { useState } from "react";
import {
  useAddStickerViewModel,
  type AddStickerViewState,
} from "./variants/add-sticker";
import {
  goToIdle,
  useIdleViewModel,
  type IdleViewState,
} from "./variants/idle";
import type { ViewModel } from "./view-model-type";
import type { ViewModelParams } from "./view-model-params";
import {
  useSelectionWindowViewModel,
  type SelectionWindowViewState,
} from "./variants/selection-window";
import {
  useEditStickerViewModel,
  type EditStickerViewState,
} from "./variants/edit-sticker";

export type ViewState =
  | AddStickerViewState
  | IdleViewState
  | SelectionWindowViewState
  | EditStickerViewState;

export function useViewModel(params: Omit<ViewModelParams, "setViewState">) {
  const [viewState, setViewState] = useState<ViewState>(() => goToIdle());

  const newParams: ViewModelParams = {
    ...params,
    setViewState,
  };

  let viewModel: ViewModel;

  const addStickerViewModel = useAddStickerViewModel(newParams);
  const idleViewModel = useIdleViewModel(newParams);
  const selectionWindowModel = useSelectionWindowViewModel(newParams);
  const editStickerViewModel = useEditStickerViewModel(newParams);

  switch (viewState.type) {
    case "add-sticker":
      viewModel = addStickerViewModel();
      break;
    case "selection-window":
      viewModel = selectionWindowModel(viewState);
      break;
    case "edit-sticker":
      viewModel = editStickerViewModel(viewState);
      break;
    case "idle":
      viewModel = idleViewModel(viewState);
      break;
    default:
      throw new Error("Invalid view state");
  }

  return viewModel;
}
