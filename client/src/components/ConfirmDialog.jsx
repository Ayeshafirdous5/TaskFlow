function ConfirmDialog({
  title,
  description,
  confirmLabel = 'Delete',
  pending = false,
  onCancel,
  onConfirm,
}) {
  return (
    <div className="dialog-backdrop">
      <section
        aria-labelledby="confirm-dialog-title"
        aria-modal="true"
        className="confirm-dialog"
        role="dialog"
      >
        <h2 id="confirm-dialog-title">{title}</h2>
        <p>{description}</p>
        <div className="dialog-actions">
          <button
            className="secondary-button"
            disabled={pending}
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
          <button
            className="danger-button"
            disabled={pending}
            onClick={onConfirm}
            type="button"
          >
            {pending ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </section>
    </div>
  )
}

export default ConfirmDialog
