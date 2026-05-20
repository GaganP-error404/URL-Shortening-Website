import { useEffect, useMemo, useState } from 'react';
import { urlService } from '../api/urlService';
import LoadingButton from '../components/LoadingButton';
import { useAuth } from '../context/AuthContext';
import { formatDate, toLocalDateTimeInputValue } from '../utils/date';
import { extractErrorMessage } from '../utils/errors';

const emptyForm = {
  originalUrl: '',
  customAlias: '',
  expiresAt: ''
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [urls, setUrls] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const stats = useMemo(() => {
    const totalClicks = urls.reduce((sum, item) => sum + item.clickCount, 0);
    const activeLinks = urls.filter((item) => !item.expired).length;
    return { totalClicks, activeLinks };
  }, [urls]);

  const minExpiry = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return toLocalDateTimeInputValue(tomorrow);
  }, []);

  const fetchUrls = async () => {
    try {
      setFetching(true);
      const { data } = await urlService.list();
      setUrls(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const validateForm = () => {
    if (!form.originalUrl.trim()) {
      return 'Original URL is required.';
    }
    if (!/^https?:\/\/.+/i.test(form.originalUrl.trim())) {
      return 'Original URL must start with http:// or https://.';
    }
    if (form.customAlias && !/^[A-Za-z0-9_-]{3,30}$/.test(form.customAlias)) {
      return 'Custom alias must be 3-30 characters and use only letters, numbers, underscores, or hyphens.';
    }
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    const payload = {
      originalUrl: form.originalUrl.trim(),
      customAlias: form.customAlias.trim() || null,
      expiresAt: form.expiresAt || null
    };

    try {
      setLoading(true);
      const { data } = await urlService.create(payload);
      setUrls((current) => [data, ...current]);
      setForm(emptyForm);
      setSuccess('Short URL created successfully.');
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    setSuccess('');
    try {
      setDeletingId(id);
      await urlService.remove(id);
      setUrls((current) => current.filter((item) => item.id !== id));
      setSuccess('URL deleted.');
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  const copyShortUrl = async (item) => {
    try {
      await navigator.clipboard.writeText(item.shortUrl);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setError('Unable to copy. Select and copy the short URL manually.');
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold text-mint">Dashboard</p>
          <h1 className="mt-2 text-3xl font-black text-ink sm:text-4xl">Welcome, {user?.name}</h1>
          <p className="mt-2 max-w-2xl text-steel">Create short URLs, manage aliases, and track click performance from one responsive workspace.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:min-w-[320px]">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-steel">Active links</p>
            <p className="mt-2 text-3xl font-black text-ink">{stats.activeLinks}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-steel">Total clicks</p>
            <p className="mt-2 text-3xl font-black text-ink">{stats.totalClicks}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={handleSubmit} className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <h2 className="text-xl font-black text-ink">Create short URL</h2>
          <div className="mt-5 space-y-4">
            {error && <div className="rounded-lg bg-coral/10 px-4 py-3 text-sm font-semibold text-coral">{error}</div>}
            {success && <div className="rounded-lg bg-mint/10 px-4 py-3 text-sm font-semibold text-emerald-800">{success}</div>}
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">Original URL</span>
              <input className="input" name="originalUrl" value={form.originalUrl} onChange={updateField} placeholder="https://example.com/long-url" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">Custom alias</span>
              <input className="input" name="customAlias" value={form.customAlias} onChange={updateField} placeholder="my-brand-link" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">Expiry date</span>
              <input className="input" name="expiresAt" type="datetime-local" min={minExpiry} value={form.expiresAt} onChange={updateField} />
            </label>
            <LoadingButton loading={loading} className="w-full" type="submit">
              Shorten URL
            </LoadingButton>
          </div>
        </form>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-black text-ink">URL analytics</h2>
              <p className="mt-1 text-sm text-steel">Clicks update after public short-link redirects.</p>
            </div>
            <button onClick={fetchUrls} className="btn-secondary" disabled={fetching}>
              Refresh
            </button>
          </div>

          {fetching ? (
            <div className="grid min-h-[260px] place-items-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-mint/20 border-t-mint" />
            </div>
          ) : urls.length === 0 ? (
            <div className="grid min-h-[260px] place-items-center px-6 text-center">
              <div>
                <p className="text-lg font-black text-ink">No URLs yet</p>
                <p className="mt-2 text-sm text-steel">Create your first short URL to see analytics here.</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-5 py-3 text-left text-xs font-black uppercase tracking-wide text-steel">Short URL</th>
                    <th className="px-5 py-3 text-left text-xs font-black uppercase tracking-wide text-steel">Original</th>
                    <th className="px-5 py-3 text-left text-xs font-black uppercase tracking-wide text-steel">Clicks</th>
                    <th className="px-5 py-3 text-left text-xs font-black uppercase tracking-wide text-steel">Created</th>
                    <th className="px-5 py-3 text-left text-xs font-black uppercase tracking-wide text-steel">Expiry</th>
                    <th className="px-5 py-3 text-right text-xs font-black uppercase tracking-wide text-steel">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {urls.map((item) => (
                    <tr key={item.id} className="align-top">
                      <td className="px-5 py-4">
                        <a className="font-bold text-mint hover:text-emerald-700" href={item.shortUrl} target="_blank" rel="noreferrer">
                          {item.shortUrl}
                        </a>
                        <p className="mt-1 text-xs text-steel">{item.expired ? 'Expired' : 'Active'}</p>
                      </td>
                      <td className="max-w-[280px] truncate px-5 py-4 text-sm text-steel">{item.originalUrl}</td>
                      <td className="px-5 py-4 text-sm font-black text-ink">{item.clickCount}</td>
                      <td className="px-5 py-4 text-sm text-steel">{formatDate(item.createdAt)}</td>
                      <td className="px-5 py-4 text-sm text-steel">{formatDate(item.expiresAt)}</td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => copyShortUrl(item)} className="btn-secondary px-3 py-2">
                            {copiedId === item.id ? 'Copied' : 'Copy'}
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="rounded-lg border border-coral/30 bg-white px-3 py-2 text-sm font-bold text-coral transition hover:bg-coral hover:text-white disabled:opacity-60"
                            disabled={deletingId === item.id}
                          >
                            {deletingId === item.id ? 'Deleting' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
