// import { TreeNode } from "./types"

import type { TreeNode } from "./types";

export const updateNode = (
  nodes: TreeNode[],
  id: string,
  updater: (node: TreeNode) => TreeNode
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === id) return updater(node);

    if (node.children) {
      return {
        ...node,
        children: updateNode(node.children, id, updater),
      };
    }

    return node;
  });
};

export const removeNode = (nodes: TreeNode[], id: string): TreeNode[] => {
  return nodes
    .filter((node) => node.id !== id)
    .map((node) =>
      node.children
        ? { ...node, children: removeNode(node.children, id) }
        : node
    );
};

/** Move `activeId` node so it sits immediately before `overId` in the tree. */
export const moveNode = (
  nodes: TreeNode[],
  activeId: string,
  overId: string
): TreeNode[] => {
  // 1. Find and extract the active node (removing it in-place)
  let active: TreeNode | null = null;

  const extract = (list: TreeNode[]): TreeNode[] =>
    list.reduce<TreeNode[]>((acc, node) => {
      if (node.id === activeId) {
        active = node;
        return acc; // skip (remove) it
      }
      return [
        ...acc,
        node.children ? { ...node, children: extract(node.children) } : node,
      ];
    }, []);

  const treeWithout = extract(nodes);
  if (!active) return nodes; // activeId not found — bail

  // 2. Insert active just before overId anywhere in the tree
  const insert = (list: TreeNode[]): TreeNode[] => {
    const overIdx = list.findIndex((n) => n.id === overId);
    if (overIdx !== -1) {
      const next = [...list];
      next.splice(overIdx, 0, active!);
      return next;
    }
    return list.map((node) =>
      node.children ? { ...node, children: insert(node.children) } : node
    );
  };

  return insert(treeWithout);
};
