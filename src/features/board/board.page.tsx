import { ArrowRightIcon, StickerIcon } from "lucide-react";

import { useNodes } from "./model/nodes";
import { useViewModel } from "./view-model/use-view-model";
import { useCanvasRect } from "./hooks/use-canvas-rect";
import { useLayoutFocus } from "./hooks/use-layout-focus";
import { useWindowEvents } from "./hooks/use-window-events";

import { Layout } from "./ui/layout";
import { Dots } from "./ui/dots";
import { Overlay } from "./ui/overlay";
import { Canvas } from "./ui/canvas";
import { Sticker } from "./ui/sticker";
import { SelectionWindow } from "./ui/selection-window";
import { Actions } from "./ui/actions";
import { ActionsButton } from "./ui/action-buttons";
import { useNodesDimensions } from "./hooks/use-nodes-dimensions";

function Board() {
  const { canvasRef, canvasRect } = useCanvasRect();
  const focusLayoutRef = useLayoutFocus();
  const { nodeRef, nodesDimensions } = useNodesDimensions();

  const viewModel = useViewModel({
    nodesModel: useNodes(),
    canvasRect,
    nodesDimensions,
  });

  useWindowEvents(viewModel);

  return (
    <Layout ref={focusLayoutRef} onKeyDown={viewModel.layout?.onKeyDown}>
      <Dots />
      <Canvas ref={canvasRef} onClick={viewModel.canvas?.onClick}>
        <Overlay
          onClick={viewModel.overlay?.onClick}
          onMouseDown={viewModel.overlay?.onMouseDown}
          onMouseUp={viewModel.overlay?.onMouseUp}
        />
        {viewModel.nodes.map((node) => (
          <Sticker
            id={node.id}
            ref={nodeRef}
            key={node.id}
            text={node.text}
            x={node.x}
            y={node.y}
            selected={node.isSelected}
            onClick={node.onClick}
          />
        ))}
      </Canvas>
      {viewModel.selectionWindow && (
        <SelectionWindow {...viewModel.selectionWindow} />
      )}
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
