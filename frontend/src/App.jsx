import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import VehicleManagement from './components/VehicleManagement';
import BookingEngine from './components/BookingEngine';
import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './components/AdminDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Car, LayoutDashboard, CalendarDays, LogOut, Shield } from 'lucide-react';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" />;
  return children;
}

function MainLayout() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      <div className="fixed inset-0 z-0">
        <img src="/images/global_bg.png" alt="Parking Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-slate-100/90 backdrop-blur-md"></div>
      </div>
      <div className="relative z-10 flex flex-col min-h-screen">
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
            <img src="/images/logo.png" alt="SmartPark Logo" className="w-8 h-8 rounded-lg" />
            <span>SmartPark</span>
          </div>
          <nav className="flex space-x-8 items-center">
            {user.role === 'admin' ? (
              <Link to="/admin" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition-colors">
                <Shield className="w-4 h-4" /> Admin Console
              </Link>
            ) : (
              <>
                <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition-colors">
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                <Link to="/vehicles" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition-colors">
                  <Car className="w-4 h-4" /> Vehicles
                </Link>
                <Link to="/book" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition-colors">
                  <CalendarDays className="w-4 h-4" /> Book Slot
                </Link>
              </>
            )}
            <div className="border-l border-slate-200 h-6 mx-2"></div>
            <div className="text-sm font-medium text-slate-800">{user.name}</div>
            <button onClick={logout} className="flex items-center gap-2 text-rose-500 hover:text-rose-600 font-medium transition-colors ml-4">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </nav>
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Routes>
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/vehicles" element={<ProtectedRoute><VehicleManagement /></ProtectedRoute>} />
          <Route path="/book" element={<ProtectedRoute><BookingEngine /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to={user.role === 'admin' ? '/admin' : '/'} />} />
        </Routes>
      </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <MainLayout />
      </Router>
    </AuthProvider>
  );
}

export default App;
