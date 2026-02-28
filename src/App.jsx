
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard'
import Energy from './pages/Energy'
import Grid from './pages/Grid'
import Batteries from './pages/Batteries'
import Analytics from './pages/Analytics'
import Control from './pages/Control'
import Maintenance from './pages/Maintenance'
import Settings from './pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <div className="p-6 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/energy" element={<Energy />} />
              <Route path="/grid" element={<Grid />} />
              <Route path="/batteries" element={<Batteries />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/control" element={<Control />} />
              <Route path="/maintenance" element={<Maintenance />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}
