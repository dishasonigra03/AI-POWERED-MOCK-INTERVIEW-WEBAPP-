import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, BrainCircuit, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null; // Only show navbar when logged in

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <div className="flex items-center space-x-3">
            <Link to="/dashboard" className="flex items-center space-x-2 group">
              <div className="bg-blue-500/10 p-2 rounded-lg border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
                <BrainCircuit className="h-5 w-5 text-blue-400" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                MockVerse
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/dashboard" className="text-sm font-medium text-slate-300 hover:text-white flex items-center transition-colors">
              <Activity className="h-4 w-4 mr-1.5" /> Dashboard
            </Link>
            <Link to="/profile" className="text-sm font-medium text-slate-300 hover:text-white flex items-center transition-colors">
              <User className="h-4 w-4 mr-1.5" /> Profile
            </Link>
            
            <div className="h-6 w-px bg-slate-700 mx-2"></div>
            
            <button 
              onClick={handleLogout}
              className="text-sm font-medium text-red-400 hover:text-red-300 flex items-center transition-colors px-3 py-1.5 rounded-lg hover:bg-red-400/10"
            >
              <LogOut className="h-4 w-4 mr-1.5" /> Logout
            </button>
          </div>
          
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
