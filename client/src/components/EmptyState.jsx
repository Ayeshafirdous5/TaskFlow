import { Inbox } from 'lucide-react'

function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}) {
  return (
    <section className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">
        <Icon size={24} strokeWidth={1.8} />
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
      {action}
    </section>
  )
}

export default EmptyState
