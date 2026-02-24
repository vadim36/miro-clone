import { ArrowRightIcon, StickerIcon } from "lucide-react";

import { useNodes } from "./model/nodes";
import { useViewModel } from "./view-model/use-view-model";
import { useCanvasRect } from "./hooks/use-canvas-rect";
import { useLayoutFocus } from "./hooks/use-layout-focus";
import { useWindowEvents } from "./hooks/use-window-events";
import { useNodesDimensions } from "./hooks/use-nodes-dimensions";
import { useWindowPositionModel } from "./model/window-position";

import { Layout } from "./ui/layout";
import { Dots } from "./ui/dots";
import { Overlay } from "./ui/overlay";
import { Canvas } from "./ui/canvas";
import { Sticker } from "./ui/nodes/sticker";
import { SelectionWindow } from "./ui/selection-window";
import { Actions } from "./ui/actions";
import { ActionsButton } from "./ui/action-buttons";
import { Arrow } from "./ui/nodes/arrow";

function Board() {
  const { canvasRef, canvasRect } = useCanvasRect();
  const focusLayoutRef = useLayoutFocus();
  const { nodeRef, nodesDimensions } = useNodesDimensions();
  const windowPositionModel = useWindowPositionModel();

  const viewModel = useViewModel({
    nodesModel: useNodes(),
    canvasRect,
    nodesDimensions,
    windowPositionModel,
  });

  useWindowEvents(viewModel);

  const windowPosition =
    viewModel.windowPosition ?? windowPositionModel.position;

  return (
    <Layout ref={focusLayoutRef} onKeyDown={viewModel.layout?.onKeyDown}>
      <Dots windowPosition={windowPosition} />
      <Canvas
        ref={canvasRef}
        overlay={
          <Overlay
            onClick={viewModel.overlay?.onClick}
            onMouseDown={viewModel.overlay?.onMouseDown}
            onMouseUp={viewModel.overlay?.onMouseUp}
          />
        }
        onClick={viewModel.canvas?.onClick}
        windowPosition={windowPosition}
      >
        {viewModel.nodes.map((node) => (
          <Sticker ref={nodeRef} key={node.id} {...node} />
        ))}
        <Arrow start={{ x: 10, y: 10 }} end={{ x: 100, y: 100 }} />
        {viewModel.selectionWindow && (
          <SelectionWindow {...viewModel.selectionWindow} />
        )}
      </Canvas>
      <Actions>
        <ActionsButton
          isActive={viewModel.actions?.addSticker?.isActive}
          onClick={viewModel.actions?.addSticker?.onClick}
        >
          <StickerIcon />
        </ActionsButton>
        <ActionsButton>
          <ArrowRightIcon />
        </ActionsButton>
      </Actions>
    </Layout>
  );
}

export const Component = Board;
