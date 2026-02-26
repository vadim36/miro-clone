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
import {
  useNodesDraggingViewModel,
  type NodesDraggingViewState,
} from "./variants/nodes-dragging";
import {
  useWindowDraggingViewModel,
  type WindowDraggingViewState,
} from "./variants/window-dragging";
import { useZoomDecorator } from "./decorator/zoom";
import {
  useAddArrowViewModel,
  type AddArrowViewState,
} from "./variants/add-arrow";
import { useCommonActionsDecorator } from "./decorator/common-actions";
import {
  useDrawArrowViewModel,
  type DrawArrowViewState,
} from "./variants/draw-arrow";

export type ViewState =
  | AddStickerViewState
  | IdleViewState
  | SelectionWindowViewState
  | EditStickerViewState
  | NodesDraggingViewState
  | WindowDraggingViewState
  | AddArrowViewState
  | DrawArrowViewState;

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
  const nodesDraggingViewModel = useNodesDraggingViewModel(newParams);
  const windowDraggingViewModel = useWindowDraggingViewModel(newParams);
  const addArrowViewModel = useAddArrowViewModel(newParams);
  const drawArrowViewModel = useDrawArrowViewModel(newParams);

  const zoomDecorator = useZoomDecorator(newParams);
  const commonActionsDecorator = useCommonActionsDecorator(newParams);

  switch (viewState.type) {
    case "add-sticker":
      viewModel = commonActionsDecorator(addStickerViewModel());
      break;
    case "add-arrow":
      viewModel = commonActionsDecorator(addArrowViewModel());
      break;
    case "selection-window":
      viewModel = selectionWindowModel(viewState);
      break;
    case "edit-sticker":
      viewModel = editStickerViewModel(viewState);
      break;
    case "nodes-dragging":
      viewModel = nodesDraggingViewModel(viewState);
      break;
    case "window-dragging":
      viewModel = windowDraggingViewModel(viewState);
      break;
    case "draw-arrow":
      viewModel = drawArrowViewModel(viewState);
      break;
    case "idle":
      viewModel = commonActionsDecorator(idleViewModel(viewState));
      break;
    default:
      throw new Error("Invalid view state");
  }

  return zoomDecorator(viewModel);
}
