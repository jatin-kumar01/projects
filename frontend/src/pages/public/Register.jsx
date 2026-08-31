import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Briefcase, UserCheck, ArrowRight } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { authService } from '../../services/authService.js';

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', role: 'ROLE_FREELANCER' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    setLoading(true);
    setError('');

    try {
      await authService.register(formData);
      await login({ email: formData.email, password: formData.password });
      if (formData.role === 'ROLE_CLIENT') {
        navigate('/client/dashboard');
      } else {
        navigate('/freelancer/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg shadow-indigo-500/25">
            SB
          </div>
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="text-dark-400 mt-2 text-sm">Join the enterprise SkillBid marketplace</p>
        </div>

        <Card className="space-y-6 p-8">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              name="fullName"
              placeholder="John Doe"
              icon={User}
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="you@example.com"
              icon={Mail}
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="Minimum 8 characters"
              icon={Lock}
              value={formData.password}
              onChange={handleChange}
              required
            />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-dark-300 mb-1.5">
                Account Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'ROLE_FREELANCER' })}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1 text-xs font-semibold transition-all ${
                    formData.role === 'ROLE_FREELANCER'
                      ? 'border-indigo-500 bg-indigo-500/10 text-white ring-1 ring-indigo-500/30'
                      : 'border-dark-700 bg-dark-900 text-dark-400 hover:text-white'
                  }`}
                >
                  <UserCheck className="w-5 h-5 text-indigo-400" />
                  <span>Freelancer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'ROLE_CLIENT' })}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1 text-xs font-semibold transition-all ${
                    formData.role === 'ROLE_CLIENT'
                      ? 'border-indigo-500 bg-indigo-500/10 text-white ring-1 ring-indigo-500/30'
                      : 'border-dark-700 bg-dark-900 text-dark-400 hover:text-white'
                  }`}
                >
                  <Briefcase className="w-5 h-5 text-violet-400" />
                  <span>Client / Employer</span>
                </button>
              </div>
            </div>

            <Button type="submit" isLoading={loading} icon={ArrowRight} className="w-full mt-2">
              Create Account
            </Button>
          </form>

          <div className="pt-2 text-center text-xs text-dark-400">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-400 font-medium hover:underline">
              Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
