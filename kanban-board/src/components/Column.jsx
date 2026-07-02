import TaskCard from './TaskCard.jsx'

export default function Column({
  column,
  tasks,
  isDragOver,
  draggingId,
  onColumnDragOver,
  onColumnDragLeave,
  onDrop,
  onDragStart,
  onDragEnd,
  onDragOverCard,
  onAddTask,
  onEditTask,
  onDeleteTask,
}) {
  return (
    <section
      className={`column${isDragOver ? ' drag-over' : ''}`}
      style={{ '--accent': column.accent }}
      onDragOver={(e) => onColumnDragOver(e, column.id)}
      onDragLeave={onColumnDragLeave}
      onDrop={(e) => onDrop(e, column.id)}
      aria-label={`${column.title} column`}
    >
      <div className="column-head">
        <div className="column-title">
          <span className="column-dot" />
          <h2>{column.title}</h2>
        </div>
        <span className="column-count">{tasks.length}</span>
      </div>

      <div className="column-body">
        {tasks.length === 0 && <div className="column-empty">No tasks yet</div>}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            isDragging={draggingId === task.id}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDragOverCard={onDragOverCard}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}
      </div>

      <button className="add-task-btn" onClick={() => onAddTask(column.id)}>
        + Add a task
      </button>
    </section>
  )
}
