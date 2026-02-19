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

  return {
    nodes,
    addSticker,
    deleteNodes,
  };
}

export type NodesModel = ReturnType<typeof useNodes>;
