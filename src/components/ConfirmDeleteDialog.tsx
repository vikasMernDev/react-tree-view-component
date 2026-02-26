import "./ConfirmDeleteDialog.css";

type Props = {
  open: boolean;
  nodeName?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export const ConfirmDeleteDialog = ({
  open,
  nodeName,
  onCancel,
  onConfirm,
}: Props) => {
  if (!open) return null;

  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <div className="dialog__title">Delete Node</div>

        <div className="dialog__content">
          <p className="dialog__text">
            Are you sure you want to delete <b>{nodeName}</b> and all its
            children?
          </p>
        </div>

        <div className="dialog__actions">
          <button className="btn btn--ghost" data-tooltip="Keep this node" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn--danger" data-tooltip="Permanently delete this node and its children" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
