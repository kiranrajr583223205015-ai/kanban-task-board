export default function Header({ total }) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark">01</span>
        <h1>Drift</h1>
      </div>
      <p>{total} {total === 1 ? 'task' : 'tasks'} on the board</p>
    </header>
  )
}
