import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import Card from '../../components/Card.jsx';
import Input from '../../components/Input.jsx';
import Button from '../../components/Button.jsx';

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', role: 'ROLE_FREELANCER' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    try {
      await login({ email: formData.email, password: formData.password });
      navigate('/freelancer/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 px-4">
      <Card className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Create Account</h2>
        {error && <div className="p-3 text-xs bg-rose-50 text-rose-600 rounded-lg">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full Name" type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
          <Input label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} required />
          <Input label="Password" type="password" name="password" value={formData.password} onChange={handleChange} required />
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">Account Type</label>
            <select name="role" value={formData.role} onChange={handleChange} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
              <option value="ROLE_FREELANCER">Freelancer</option>
              <option value="ROLE_CLIENT">Client</option>
            </select>
          </div>
          <Button type="submit" className="w-full">Create Account</Button>
        </form>
      </Card>
    </div>
  );
}
