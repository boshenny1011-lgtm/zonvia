import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function AccountRegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (password !== confirmPassword) {
      setSuccess(null);
      setError('Passwords do not match.');
      return;
    }
    const result = await register({ firstName, lastName, email, password });
    if (!result.ok) {
      setSuccess(null);
      setError(result.message);
      return;
    }
    setError(null);
    setSuccess('Account created successfully. Redirecting to your account...');
    window.setTimeout(() => navigate('/account', { replace: true }), 600);
  }

  return (
    <div className="min-h-screen bg-[#f7f8f6] py-12">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3d8a28]">Create account</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">Set up your customer profile</h1>
        <p className="mt-3 text-sm text-gray-600">Save addresses, track orders, and speed up checkout.</p>

        {error ? (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}
        {success ? <div className="mt-5 rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">{success}</div> : null}

        <form className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
          <label className="block text-sm font-medium text-gray-700">
            First name
            <input value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="mt-1 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:border-[#3d8a28] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20" />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Last name
            <input value={lastName} onChange={(e) => setLastName(e.target.value)} required className="mt-1 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:border-[#3d8a28] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20" />
          </label>
          <label className="block text-sm font-medium text-gray-700 sm:col-span-2">
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:border-[#3d8a28] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20" />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:border-[#3d8a28] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20" />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Confirm password
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="mt-1 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:border-[#3d8a28] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20" />
          </label>
          <button type="submit" className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-gray-900 px-6 text-sm font-semibold text-white transition hover:bg-gray-800 sm:col-span-2">
            Create account
          </button>
        </form>

        <p className="mt-5 text-sm text-gray-600">
          Already registered?{' '}
          <Link to="/account/login" className="font-semibold text-[#2d6b24] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

