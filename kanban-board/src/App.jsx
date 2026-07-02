import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import Header from './components/Header.jsx'
import Column from './components/Column.jsx'
import TaskModal from './components/TaskModal.jsx'

const COLUMNS = [
  { id: 'todo', title: 'To Do', accent: 'var(--todo)' },
  { id: 'progress', title: 'In Progress', accent: 'var(--progress)' },
  { id: 'done', title: 'Completed', accent: 'var(--done)' },
]

const SEED_TASKS = [
  {
    id: 'seed-1',
    columnId: 'todo',
    title: 'Sketch the onboarding flow',
    description: 'Rough wireframes for the first-run experience.',
    priority: 'medium',
    dueDate: '',
  },
  {
    id: 'seed-2',
    columnId: 'progress',
    title: 'Wire up drag-and-drop',
    description: 'Native HTML5 DnD between columns, with reordering.',
    priority: 'high',
    dueDate: '',
  },
  {
    id: 'seed-3',
    columnId: 'done',
    title: 'Set up the repo',
    description: 'Vite + React scaffold, README, gitignore.',
    priority: 'low',
    dueDate: '',
  },
]

function newId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `task-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage('kanban:tasks', SEED_TASKS)

  const [draggingId, setDraggingId] = useState(null)
  const [dragOverColumn, setDragOverColumn] = useState(null)
  const [dragOverCardId, setDragOverCardId] = useState(null)

  const [modalState, setModalState] = useState(null) // { mode: 'create' | 'edit', columnId?, task? }

  function handleDragStart(e, taskId) {
    setDraggingId(taskId)
    e.dataTransfer.setData('text/plain', taskId)
    e.dataTransfer.effectAllowed = 'move'
  }

  function handleDragEnd() {
    setDraggingId(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
  }

  function handleColumnDragOver(e, columnId) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverColumn(columnId)
  }

  function handleColumnDragLeave(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    setDragOverColumn(null)
  }

  function handleDragOverCard(e, taskId) {
    e.preventDefault()
    e.stopPropagation()
    setDragOverCardId(taskId)
  }

  function handleDrop(e, columnId) {
    e.preventDefault()
    const taskId = draggingId || e.dataTransfer.getData('text/plain')
    if (!taskId) return

    setTasks((prev) => {
      const dragged = prev.find((t) => t.id === taskId)
      if (!dragged) return prev

      const without = prev.filter((t) => t.id !== taskId)
      let insertIndex

      if (dragOverCardId && dragOverCardId !== taskId) {
        insertIndex = without.findIndex((t) => t.id === dragOverCardId)
        if (insertIndex === -1) insertIndex = without.length
      } else {
        let lastIdx = -1
        without.forEach((t, i) => {
          if (t.columnId === columnId) lastIdx = i
        })
        insertIndex = lastIdx + 1
      }

      const result = [...without]
      result.splice(insertIndex, 0, { ...dragged, columnId })
      return result
    })

    setDraggingId(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
  }

  function openCreateModal(columnId) {
    setModalState({ mode: 'create', columnId })
  }

  function openEditModal(task) {
    setModalState({ mode: 'edit', task })
  }

  function closeModal() {
    setModalState(null)
  }

  function saveTask(formData) {
    if (modalState.mode === 'create') {
      const task = { id: newId(), columnId: modalState.columnId, ...formData }
      setTasks((prev) => [...prev, task])
    } else {
      setTasks((prev) =>
        prev.map((t) => (t.id === modalState.task.id ? { ...t, ...formData } : t)),
      )
    }
    closeModal()
  }

  function deleteTask(taskId) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId))
  }

  return (
    <div className="app">
      <Header total={tasks.length} />

      <main className="board">
        {COLUMNS.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={tasks.filter((t) => t.columnId === column.id)}
            isDragOver={dragOverColumn === column.id}
            draggingId={draggingId}
            onColumnDragOver={handleColumnDragOver}
            onColumnDragLeave={handleColumnDragLeave}
            onDrop={handleDrop}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOverCard={handleDragOverCard}
            onAddTask={openCreateModal}
            onEditTask={openEditModal}
            onDeleteTask={deleteTask}
          />
        ))}
      </main>

      {modalState && (
        <TaskModal
          initialTask={modalState.mode === 'edit' ? modalState.task : null}
          columnTitle={COLUMNS.find((c) => c.id === modalState.columnId)?.title}
          onSave={saveTask}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
