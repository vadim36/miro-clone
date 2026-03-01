import { useMemo } from "react";
import {
  isRelativePoint,
  resolveRelativePoint,
  type RelativeBase,
} from "../../domain/point";
import type { Node } from "../../model/nodes";
import type { ViewModel } from "../view-model-type";

export function createRelativeBase(nodes: Node[]): RelativeBase {
  return Object.fromEntries(
    nodes
      .filter((node) => node.type === "sticker")
      .map((node) => [node.id, node]),
  );
}

export function resolveRelativePoints(
  nodes: Node[],
  relativeBase: RelativeBase,
) {
  return nodes.map((node) => {
    let resultNode = node;

    if (resultNode.type === "arrow" && isRelativePoint(resultNode.start)) {
      resultNode = {
        ...resultNode,
        start: resolveRelativePoint(relativeBase, resultNode.start),
      };
    }

    if (resultNode.type === "arrow" && isRelativePoint(resultNode.end)) {
      resultNode = {
        ...resultNode,
        end: resolveRelativePoint(relativeBase, resultNode.end),
      };
    }

    return resultNode;
  });
}

export function useResolveRelativeStaticDecorator(
  viewModel: ViewModel,
): ViewModel {
  const nodes = useMemo(() => {
    const relativeBase = createRelativeBase(viewModel.nodes);
    return resolveRelativePoints(viewModel.nodes, relativeBase);
  }, [viewModel.nodes]);

  return {
    ...viewModel,
    nodes,
  };
}
