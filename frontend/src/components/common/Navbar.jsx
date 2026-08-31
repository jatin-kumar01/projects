import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Sparkles, LogOut, ShieldAlert, PlusCircle } from 'lucide-react';
import { Button } from '../ui/Button.jsx';

export default function Navbar() {
  const { user, isAuthenticated, role, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const isClient = role === 'ROLE_CLIENT';
  const isAdmin = role === 'ROLE_ADMIN';

  return (
    <header className="sticky top-0 z-40 w-full bg-dark-950/80 backdrop-blur-xl border-b border-dark-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-indigo-500 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            SB
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-tight text-white flex items-center gap-1">
              Skill<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Bid</span>
            </span>
            <span className="text-[9px] font-semibold tracking-widest uppercase text-indigo-400/80 -mt-1">Enterprise AI</span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-dark-300">
          <Link to="/projects" className="hover:text-white transition-colors">Browse Projects</Link>
          <Link to="/ai/proposal-generator" className="hover:text-indigo-400 transition-colors flex items-center gap-1.5 text-indigo-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> AI Pitch Tool
          </Link>
          <Link to="/ai/skill-gap" className="hover:text-violet-400 transition-colors flex items-center gap-1.5 text-violet-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Skill Matcher
          </Link>
        </nav>

        {/* Right Auth / Profile Controls */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {isClient && (
                <Link to="/client/projects/new">
                  <Button size="sm" icon={PlusCircle} variant="outline">
                    Post Job
                  </Button>
                </Link>
              )}
              {isAdmin && (
                <Link to="/admin/dashboard">
                  <Button size="sm" variant="danger" icon={ShieldAlert}>
                    Admin Panel
                  </Button>
                </Link>
              )}
              <Link to="/profile" className="flex items-center gap-2 text-xs font-semibold text-white hover:text-indigo-400">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
              </Link>
              <Button size="sm" variant="ghost" onClick={handleLogout} icon={LogOut}>
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
