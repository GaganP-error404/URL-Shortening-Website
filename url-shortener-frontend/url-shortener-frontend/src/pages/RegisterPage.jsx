import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoadingButton from '../components/LoadingButton';
import { useAuth } from '../context/AuthContext';
import { extractErrorMessage } from '../utils/errors';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (form.name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      await register(form);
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
        <p className="text-sm font-bold text-mint">Create workspace</p>
        <h1 className="mt-2 text-3xl font-black text-ink">Register your account</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {error && <div className="rounded-lg bg-coral/10 px-4 py-3 text-sm font-semibold text-coral">{error}</div>}
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">Name</span>
            <input className="input" name="name" value={form.name} onChange={updateField} placeholder="Aarav Sharma" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">Email</span>
            <input className="input" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">Password</span>
            <input className="input" name="password" type="password" value={form.password} onChange={updateField} placeholder="Minimum 6 characters" />
          </label>
          <LoadingButton loading={loading} className="w-full" type="submit">
            Create account
          </LoadingButton>
        </form>
        <p className="mt-6 text-center text-sm text-steel">
          Already registered? <Link to="/login" className="font-bold text-mint hover:text-emerald-700">Login</Link>
        </p>
      </section>
    </main>
  );
}
