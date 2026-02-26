import { useEffect, useState } from "react";
import type { TreeNode } from "./types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import "./TreeNodeItem.css";

type Props = {
  node: TreeNode;
  level: number;
  expanded: boolean;
  isEditing: boolean;
  onToggle: () => void;
  onAdd: () => void;
  onDelete: () => void;
  onRename: (label: string) => void;
};

export const TreeNodeItem = ({
  node,
  level,
  expanded,
  isEditing,
  onToggle,
  onAdd,
  onDelete,
  onRename,
}: Props) => {
  const [value, setValue] = useState(node.label);
const [editing, setEditing] = useState(isEditing);

useEffect(() => {
  setEditing(isEditing);
}, [isEditing]);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: node.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  useEffect(() => {
    if (node.isNew) {
      setEditing(true);
    }
  }, [node.isNew]);

  const letterMatch = node.label.match(/[A-Z]+$/);
  const letter = letterMatch ? letterMatch[0] : "A";

  return (
    <div
      ref={setNodeRef}
      className="tree-node"
      style={{ marginLeft: `${level * 32}px`, ...style }}
    >
      {/* vertical connector */}
      {level > 0 && <div className="tree-node__connector" />}

      <div className="tree-node__row">
        {/* Drag handle */}
        <button
          className="icon-btn drag-handle"
          data-tooltip="Drag to reorder"
          {...attributes}
          {...listeners}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M11 18c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm-2-8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 4c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
        </button>

        {(node.hasChildren || node.children) && (
          <button
            className="icon-btn toggle-btn"
            data-tooltip={expanded ? "Collapse" : "Expand"}
            onClick={onToggle}
          >
            {expanded ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            )}
          </button>
        )}

        {/* node pill */}
        <div className="tree-node__pill">
          {/* green badge */}
          <div className="tree-node__badge">{letter}</div>

          {editing ? (
            <input
              className="tree-node__input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onBlur={() => {
                if (value.trim() === "") return; // prevent empty name
                onRename(value);
                setEditing(false);
              }}
              autoFocus
            />
          ) : (
            <span
              className="tree-node__label"
              onDoubleClick={() => setEditing(true)}
            >
              {node.label}
            </span>
          )}

          {node.isLoading && <div className="spinner" />}

          <button
            className="icon-btn"
            data-tooltip="Add child node"
            onClick={onAdd}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
          </button>

          <button
            className="icon-btn icon-btn--danger"
            data-tooltip="Delete node"
            onClick={onDelete}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
            </svg>
          </button>

          <button
            className="icon-btn"
            data-tooltip="Rename node"
            onClick={() => setEditing(true)}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
