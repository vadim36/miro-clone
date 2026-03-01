import { useState } from "react";
import type { Point } from "../domain/point";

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

type ArrowNode = NodeBase & {
  type: "arrow";
  start: Point;
  end: Point;
};

export type Node = StickerNode | ArrowNode;

export function useNodes() {
  const [nodes, setNodes] = useState<Node[]>([
    {
      id: "1",
      type: "sticker",
      text: "Default",
      x: 100,
      y: 100,
    },
    {
      id: "2",
      type: "sticker",
      text: "Default",
      x: 300,
      y: 300,
    },
    {
      id: crypto.randomUUID(),
      type: "arrow",
      start: { x: 10, y: 10, idRelativeTo: "1" },
      end: { x: 20, y: 20, idRelativeTo: "2" },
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

  function addArrow(data: { start: Point; end: Point }) {
    setNodes([
      ...nodes,
      {
        id: crypto.randomUUID(),
        type: "arrow",
        ...data,
      },
    ]);
  }

  function deleteNodes(ids: string[]) {
    setNodes((prev) => {
      const relativeArrowsIds = prev
        .filter(
          (node) =>
            (node.type === "arrow" &&
              node.start.idRelativeTo &&
              ids.includes(node.start.idRelativeTo)) ||
            (node.type === "arrow" &&
              node.end.idRelativeTo &&
              ids.includes(node.end.idRelativeTo)),
        )
        .map((node) => node.id);

      return prev.filter(
        (node) =>
          !ids.includes(node.id) && !relativeArrowsIds.includes(node.id),
      );
    });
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
    positions: { id: string; point: Point; type?: "start" | "end" }[],
  ) {
    const recordPositions = Object.fromEntries(
      positions.map((position) => [
        `${position.id}${position.type ?? ""}`,
        position,
      ]),
    );

    setNodes((prevNodes) =>
      prevNodes.map((node) => {
        if (node.type === "arrow") {
          const newStartPosition = recordPositions[`${node.id}start`];
          const newEndPosition = recordPositions[`${node.id}end`];

          return {
            ...node,
            start: newStartPosition?.point ?? node.start,
            end: newEndPosition?.point ?? node.end,
          };
        }

        const newPosition = recordPositions[node.id];
        if (newPosition) {
          return { ...node, ...newPosition.point };
        }

        return node;
      }),
    );
  }

  return {
    nodes,
    addSticker,
    addArrow,
    deleteNodes,
    updateSticker,
    updateNodePosition,
  };
}

export type NodesModel = ReturnType<typeof useNodes>;
