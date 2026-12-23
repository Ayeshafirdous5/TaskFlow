import { AlertCircle } from 'lucide-react'

function ErrorMessage({
  message,
  onRetry,
  retryLabel = 'Try again',
  compact = false,
}) {
  return (
    <div
      className={`error-message${compact ? ' error-message-compact' : ''}`}
      role="alert"
    >
      <AlertCircle size={18} aria-hidden="true" />
      <p>{message}</p>
      {onRetry && (
        <button className="error-retry" type="button" onClick={onRetry}>
          {retryLabel}
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
