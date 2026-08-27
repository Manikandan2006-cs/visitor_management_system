import { HashRouter, Routes, Route } from 'react-router-dom';
import { VisitorProvider } from './context/VisitorContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Visitors from './pages/Visitors';
import AddVisitor from './pages/AddVisitor';
import Reports from './pages/Reports';

export default function App() {
  return (
    <VisitorProvider>
      <HashRouter>
        <div className="app-shell">
          <Navbar />
          <div className="app-shell__body">
            <Sidebar />
            <main className="app-shell__content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/visitors" element={<Visitors />} />
                <Route path="/add-visitor" element={<AddVisitor />} />
                <Route path="/reports" element={<Reports />} />
              </Routes>
            </main>
          </div>
        </div>
      </HashRouter>
    </VisitorProvider>
  );
}
