import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-dark-100 font-sans">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-dark-800 bg-dark-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-dark-400 space-y-2">
          <p className="font-medium text-dark-300">SkillBid © 2026 Enterprise AI Freelance Marketplace. All rights reserved.</p>
          <p>Powered by Spring Boot Microservices, Reactive Gateway, PostgreSQL, and React 19.</p>
        </div>
      </footer>
    </div>
  );
}
