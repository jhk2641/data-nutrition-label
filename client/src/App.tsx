import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CreateLabel from './pages/CreateLabel';
import EditLabel from './pages/EditLabel';
import ViewLabel from './pages/ViewLabel';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/labels/new" element={<CreateLabel />} />
            <Route path="/labels/:id" element={<ViewLabel />} />
            <Route path="/labels/:id/edit" element={<EditLabel />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
