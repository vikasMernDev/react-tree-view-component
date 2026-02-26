import { useState, useRef } from "react";
import { updateNode, removeNode, moveNode } from "./treeUtils";
import type { TreeNode } from "./types";
import { getNextNodeName } from "./nameGenerator";

export const useTreeState = (initial: TreeNode[]) => {
  const [tree, setTree] = useState<TreeNode[]>(initial);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [editingId, setEditingId] = useState<string | null>(null);
  const loadedIds = useRef<Set<string>>(new Set());

  const toggleNode = (id: string) => {
    const newExpanded = new Set(expanded);

    if (expanded.has(id)) {
      newExpanded.delete(id);
      setExpanded(newExpanded);
      return;
    }

    newExpanded.add(id);
    setExpanded(newExpanded);

    lazyLoad(id);
  };

  const lazyLoad = (id: string) => {
    // If children were already created (via expand or addNode), don't add another.
    if (loadedIds.current.has(id)) return;
    loadedIds.current.add(id);

    // Create one child whose label is derived from the parent's label.
    setTree((prev) =>
      updateNode(prev, id, (node: TreeNode) => {
        const match = node.label.match(/([A-Z]+)$/);
        const parentSuffix = match ? match[1] : "1";
        const childLabel = node.label.replace(/[A-Z]+$/, parentSuffix + "1");

        const newChild: TreeNode = {
          id: crypto.randomUUID(),
          label: childLabel,
          hasChildren: true,
        };

        return {
          ...node,
          children: [...(node.children || []), newChild],
        };
      })
    );
  };

  const addNode = (parentId: string) => {
    const newId = crypto.randomUUID();
    if (editingId) {
      const node = findNodeById(tree, editingId);

      if (!node?.label.trim()) {
        deleteNode(editingId);
      }
    }
    const newNode: TreeNode = {
      id: newId,
      label: "",   // empty for editing
    };

    loadedIds.current.add(parentId);

    setTree((prev) =>
      updateNode(prev, parentId, (node: TreeNode) => ({
        ...node,
        children: [...(node.children || []), newNode],
      }))
    );

    // 👇 AUTO EXPAND PARENT HERE
    setExpanded((prev) => {
      const next = new Set(prev);
      next.add(parentId);
      return next;
    });
    setEditingId(newId);
    return newId; // 👈 IMPORTANT
  };

  const findNodeById = (
  nodes: TreeNode[],
  id: string
): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;

    if (node.children) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
};

  const deleteNode = (id: string) => {
    setTree((prev) => removeNode(prev, id));
  };

  const reorderNode = (activeId: string, overId: string) => {
    setTree((prev) => moveNode(prev, activeId, overId));
  };

  const renameNode = (id: string, label: string) => {
    setTree((prev) =>
      updateNode(prev, id, (node: TreeNode) => ({
        ...node,
        label,
      }))
    );
    setEditingId(null);
  };

  const addRootNode = () => {
    const newNode: TreeNode = {
      id: crypto.randomUUID(),
      label: getNextNodeName(),
      hasChildren: true,
    };

    setTree((prev) => [...prev, newNode]);
  };

  return {
    tree,
    expanded,
    editingId,
    toggleNode,
    addNode,
    deleteNode,
    renameNode,
    reorderNode,
    setTree,
    addRootNode,
  };
};