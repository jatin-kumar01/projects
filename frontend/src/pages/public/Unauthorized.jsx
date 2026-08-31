import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, LayoutDashboard } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { AuthContext } from '../../context/AuthContext.jsx';

export default function Unauthorized() {
  const { role } = useContext(AuthContext);

  const getDashboardPath = () => {
    const normalized = (role || '').replace('ROLE_', '').toUpperCase();
    if (normalized === 'ADMIN') return '/admin';
    if (normalized === 'CLIENT') return '/client/dashboard';
    return '/freelancer/dashboard';
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <Card className="p-8 space-y-6">
          <div className="w-16 h-16 bg-red-500/10 text-red-400 rounded-2xl flex items-center justify-center mx-auto border border-red-500/20">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Access Restricted</h1>
            <p className="text-sm text-dark-300">
              You do not have permission to access this page. Your role does not grant administrative or restricted access to this resource.
            </p>
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <Link to={getDashboardPath()}>
              <Button icon={LayoutDashboard} className="w-full">
                Return to My Dashboard
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="w-full">
                Switch Account / Sign In
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
