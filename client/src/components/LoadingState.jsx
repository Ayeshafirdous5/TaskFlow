function LoadingState({ message = 'Loading...', fullPage = false }) {
  return (
    <div
      className={`loading-state${fullPage ? ' loading-state-full-page' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="loading-indicator" aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}

export default LoadingState
