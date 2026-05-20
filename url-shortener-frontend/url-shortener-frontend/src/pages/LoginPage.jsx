import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoadingButton from '../components/LoadingButton';
import { useAuth } from '../context/AuthContext';
import { extractErrorMessage } from '../utils/errors';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Email and password are required.');
      return;
    }

    try {
      setLoading(true);
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl place-items-center px-4 py-10 sm:px-6 lg:px-8">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        <p className="text-sm font-bold text-mint">Welcome back</p>
        <h1 className="mt-2 text-3xl font-black text-ink">Login to LinkPilot</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {error && <div className="rounded-lg bg-coral/10 px-4 py-3 text-sm font-semibold text-coral">{error}</div>}
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">Email</span>
            <input className="input" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">Password</span>
            <input className="input" name="password" type="password" value={form.password} onChange={updateField} placeholder="Your password" />
          </label>
          <LoadingButton loading={loading} className="w-full" type="submit">
            Login
          </LoadingButton>
        </form>
        <p className="mt-6 text-center text-sm text-steel">
          New here? <Link to="/register" className="font-bold text-mint hover:text-emerald-700">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
