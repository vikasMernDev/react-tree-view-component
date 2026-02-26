import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { TreeNodeItem } from "./TreeNodeItem";
import { useTreeState } from "./useTreeState";
import type { TreeNode } from "./types";
import { useState } from "react";
import { ConfirmDeleteDialog } from "./ConfirmDeleteDialog";
import "./AdvancedTreeView.css";

type Props = {
  data: TreeNode[];
};

export const AdvancedTreeView = ({ data }: Props) => {
  const {
    tree,
    expanded,
    editingId,
    toggleNode,
    addNode,
    deleteNode,
    renameNode,
    reorderNode,
    addRootNode,
  } = useTreeState(data);

  const [nodeToDelete, setNodeToDelete] = useState<{
    id: string;
    label: string;
  } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }, // require 5px movement before drag starts
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorderNode(String(active.id), String(over.id));
    }
  };

  /** Collect all node IDs in order (flat, for SortableContext at each level) */
  const getIds = (nodes: TreeNode[]) => nodes.map((n) => n.id);

  const renderNodes = (nodes: TreeNode[], level = 0) => (
    <SortableContext
      items={getIds(nodes)}
      strategy={verticalListSortingStrategy}
    >
      {nodes.map((node) => {
        const isExpanded = expanded.has(node.id);

        return (
          <div key={node.id}>
            <TreeNodeItem
              node={node}
              level={level}
              expanded={isExpanded}
              isEditing={editingId === node.id}  
              onToggle={() => toggleNode(node.id)}
              onAdd={() => addNode(node.id)}
              onDelete={() =>
                setNodeToDelete({ id: node.id, label: node.label })
              }
              onRename={(label) => renameNode(node.id, label)}
            />

            {isExpanded &&
              node.children &&
              renderNodes(node.children, level + 1)}
          </div>
        );
      })}
    </SortableContext>
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="tree-view">
        <div className="tree-view__header">
          <button
            className="btn btn--primary"
            data-tooltip="Add a new root-level node"
            data-tooltip-pos="bottom"
            onClick={addRootNode}
          >
            <span className="btn__icon">+</span>
            Add Level
          </button>
        </div>

        {renderNodes(tree)}

        <ConfirmDeleteDialog
          open={!!nodeToDelete}
          nodeName={nodeToDelete?.label}
          onCancel={() => setNodeToDelete(null)}
          onConfirm={() => {
            if (nodeToDelete) {
              deleteNode(nodeToDelete.id);
              setNodeToDelete(null);
            }
          }}
        />
      </div>
    </DndContext>
  );
};
