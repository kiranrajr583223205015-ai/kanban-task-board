function formatDate(iso) {
  if (!iso) return null
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export default function TaskCard({
  task,
  isDragging,
  onDragStart,
  onDragEnd,
  onDragOverCard,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className={`card${isDragging ? ' dragging' : ''}`}
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      onDragOver={(e) => onDragOverCard(e, task.id)}
      role="group"
      aria-label={`Task: ${task.title}`}
    >
      <div className="card-top">
        <p className="card-title">{task.title}</p>
        <div className="card-actions">
          <button
            className="icon-btn"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            title="Edit"
          >
            ✎
          </button>
          <button
            className="icon-btn delete"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
            title="Delete"
          >
            ✕
          </button>
        </div>
      </div>

      {task.description && <p className="card-desc">{task.description}</p>}

      <div className="card-meta">
        <span className={`priority-pill priority-${task.priority}`}>{task.priority}</span>
        {task.dueDate && <span>due {formatDate(task.dueDate)}</span>}
      </div>
    </div>
  )
}
