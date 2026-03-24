import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import RoomDetails from './pages/RoomDetails';
import CityExplorer from './pages/CityExplorer';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

function ProtectedAdminRoute({ children }: { children: React.ReactNode }) {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans selection:bg-[#C5A059] selection:text-[#0A192F]">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/city-explorer" element={<CityExplorer />} />
            <Route path="/admin" element={
              <ProtectedAdminRoute>
                <AdminDashboard />
              </ProtectedAdminRoute>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/room/:id" element={<RoomDetails />} />
          </Routes>
        </main>
        
        <footer className="bg-[#0A192F] text-white py-12 border-t border-[#C5A059]/20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-serif tracking-widest uppercase text-[#C5A059] mb-4">BAID HOTEL</h2>
            <p className="text-gray-500 text-sm max-w-md mx-auto mb-8">
              Redefining the standards of luxury hospitality since 1998. Your comfort is our ultimate masterpiece.
            </p>
            <div className="flex justify-center space-x-6 text-gray-400 text-xs uppercase tracking-widest">
              <Link to="/privacy" className="hover:text-[#C5A059]">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-[#C5A059]">Terms of Service</Link>
              <Link to="/contact" className="hover:text-[#C5A059]">Contact Us</Link>
            </div>
            <div className="mt-12 pt-8 border-t border-white/5 text-gray-600 text-[10px] uppercase tracking-[0.2em]">
              © 2026 BAID HOTEL International. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
