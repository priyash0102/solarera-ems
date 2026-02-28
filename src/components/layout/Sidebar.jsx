
import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 text-white p-5 space-y-4">
      <h2 className="text-xl font-bold">Solarera</h2>
      <nav className="flex flex-col space-y-2">
        <Link to="/">Dashboard</Link>
        <Link to="/energy">Energy</Link>
        <Link to="/grid">Grid</Link>
        <Link to="/batteries">Batteries</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/control">Control</Link>
        <Link to="/maintenance">Maintenance</Link>
        <Link to="/settings">Settings</Link>
      </nav>
    </div>
  )
}
