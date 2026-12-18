/** Content of a destructive confirmation dialog. Cancel is focused first (safe default). */
export function ConfirmBody({
  titleId,
  descId,
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}: {
  titleId: string;
  descId: string;
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="p-5">
      <h2 id={titleId} className="text-xl font-semibold">
        {title}
      </h2>
      <p id={descId} className="mt-2 text-sm break-words text-muted-foreground">
        {description}
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          autoFocus
          onClick={onCancel}
          className="h-11 rounded-md border border-border-strong bg-surface px-4 font-medium hover:bg-surface-muted"
        >
          Cancel
        </button>
        <button type="button" onClick={onConfirm} className="h-11 rounded-md bg-danger px-4 font-medium text-surface hover:opacity-90">
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}
