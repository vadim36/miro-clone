import type { NodesModel } from "../model/nodes"
import type { ViewStateModel } from "./use-view-model"
import type { CanvasRect } from "../hooks/use-canvas-rect"

export type ViewModelParams = {
  viewStateModel: ViewStateModel;
  nodesModel: NodesModel;
  canvasRect?: CanvasRect;
};