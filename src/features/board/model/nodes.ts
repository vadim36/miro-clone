import { useState } from "react";

type NodeBase = {
  id: string;
  type: string;
};

type StickerNode = NodeBase & {
  type: "sticker";
  x: number;
  y: number;
  text: string;
};

type Node = StickerNode;

export function useNodes() {
  const [nodes, setNodes] = useState<Node[]>([
    {
      id: crypto.randomUUID(),
      type: "sticker",
      text: "Default",
      x: 100,
      y: 100,
    },
  ]);

  function addSticker(data: { text: string; x: number; y: number }) {
    setNodes([
      ...nodes,
      {
        id: crypto.randomUUID(),
        type: "sticker",
        ...data,
      },
    ]);
  }

  function deleteNodes(ids: string[]) {
    setNodes((prev) => prev.filter((node) => !ids.includes(node.id)));
  }

  function updateSticker(id: string, text: string) {
    setNodes((prev) =>
      prev.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            text: text,
          };
        }

        return node;
      }),
    );
  }

  function updateNodePosition(
    positions: { id: string; x: number; y: number }[],
  ) {
    const recordPositions = Object.fromEntries(
      positions.map((position) => [
        position.id,
        { x: position.x, y: position.y },
      ]),
    );

    setNodes((prevNodes) =>
      prevNodes.map((node) => {
        const newPosition = recordPositions[node.id];
        if (newPosition) {
          return { ...node, x: newPosition.x, y: newPosition.y };
        }
        return node;
      }),
    );
  }

  return {
    nodes,
    addSticker,
    deleteNodes,
    updateSticker,
    updateNodePosition,
  };
}

export type NodesModel = ReturnType<typeof useNodes>;
