import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit rounded-full border border-mint/20 bg-mint/10 px-4 py-2 text-sm font-semibold text-emerald-800">
            Portfolio-grade full-stack URL analytics
          </div>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
            LinkPilot
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-steel">
            Create branded short links, protect every dashboard route with JWT authentication, and track clicks with a clean analytics workspace built for recruiters to inspect.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn-primary">
              {isAuthenticated ? 'Open dashboard' : 'Start shortening'}
            </Link>
            <Link to="/login" className="btn-secondary">
              View demo flow
            </Link>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4">
            <div>
              <dt className="text-2xl font-black text-ink">JWT</dt>
              <dd className="text-sm text-steel">secured auth</dd>
            </div>
            <div>
              <dt className="text-2xl font-black text-ink">JPA</dt>
              <dd className="text-sm text-steel">managed schema</dd>
            </div>
            <div>
              <dt className="text-2xl font-black text-ink">0ms</dt>
              <dd className="text-sm text-steel">UI guesswork</dd>
            </div>
          </dl>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(0,168,120,0.16),transparent_30%),linear-gradient(135deg,#ffffff,#e8f4f8)]" />
          <div className="relative p-6">
            <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-5">
              <div>
                <p className="text-sm font-bold text-mint">Dashboard Preview</p>
                <p className="text-2xl font-black text-ink">URL command center</p>
              </div>
              <span className="rounded-full bg-coral/10 px-3 py-1 text-sm font-bold text-coral">Live</span>
            </div>
            <div className="space-y-4">
              {[
                ['portfolio', 'https://example.com/projects/full-stack-url-shortener', '1,248 clicks'],
                ['resume-2026', 'https://drive.google.com/resume-aarav', '672 clicks'],
                ['spring-api', 'https://github.com/aarav/url-shortener-backend', '391 clicks']
              ].map(([code, target, clicks]) => (
                <div key={code} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-black text-ink">localhost:8080/{code}</p>
                    <p className="rounded-full bg-skyglass px-3 py-1 text-xs font-bold text-steel">{clicks}</p>
                  </div>
                  <p className="mt-2 truncate text-sm text-steel">{target}</p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-mint" style={{ width: code === 'portfolio' ? '84%' : code === 'resume-2026' ? '58%' : '38%' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
