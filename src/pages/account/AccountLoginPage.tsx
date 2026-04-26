import { FormEvent, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function AccountLoginPage() {
  const { signIn, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = (location.state as { from?: string } | undefined)?.from || '/account';

  useEffect(() => {
    if (isAuthenticated) navigate('/account', { replace: true });
  }, [isAuthenticated, navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await signIn(email, password);
    setIsSubmitting(false);
    if (!result.ok) {
      setSuccess(null);
      setError(result.message);
      return;
    }
    setError(null);
    setSuccess('Signed in successfully. Redirecting...');
    window.setTimeout(() => navigate(redirectTo, { replace: true }), 500);
  }

  return (
    <div className="min-h-screen bg-[#f7f8f6] py-12">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:grid-cols-2">
        <div className="bg-gray-900 p-10 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">ZONVIA Account</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
            Sign in to track orders, manage delivery details, and continue checkout across devices.
          </p>
        </div>
        <div className="p-8 sm:p-10">
          <h2 className="text-xl font-semibold text-gray-900">Sign in</h2>
          <p className="mt-1 text-sm text-gray-500">Use your email and password.</p>

          {error ? (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}
          {success ? <div className="mt-5 rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">{success}</div> : null}

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <label className="block text-sm font-medium text-gray-700">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:border-[#3d8a28] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
              />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:border-[#3d8a28] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
              />
            </label>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-lg bg-gray-900 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          <p className="mt-5 text-sm text-gray-600">
            New here?{' '}
            <Link to="/account/register" className="font-semibold text-[#2d6b24] hover:underline">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

