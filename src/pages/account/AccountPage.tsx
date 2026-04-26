import { Link, Navigate } from 'react-router-dom';
import { Package, Settings, User2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export function AccountPage() {
  const { user, isAuthenticated, syncProfile } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [sAddress1, setSAddress1] = useState(user?.shippingAddress?.address1 || '');
  const [sAddress2, setSAddress2] = useState(user?.shippingAddress?.address2 || '');
  const [sCity, setSCity] = useState(user?.shippingAddress?.city || '');
  const [sProvince, setSProvince] = useState(user?.shippingAddress?.province || '');
  const [sZip, setSZip] = useState(user?.shippingAddress?.zip || '');
  const [sCountry, setSCountry] = useState(user?.shippingAddress?.country || 'Netherlands');
  const [sCompany, setSCompany] = useState(user?.shippingAddress?.company || '');
  const [bAddress1, setBAddress1] = useState(user?.billingAddress?.address1 || '');
  const [bAddress2, setBAddress2] = useState(user?.billingAddress?.address2 || '');
  const [bCity, setBCity] = useState(user?.billingAddress?.city || '');
  const [bProvince, setBProvince] = useState(user?.billingAddress?.province || '');
  const [bZip, setBZip] = useState(user?.billingAddress?.zip || '');
  const [bCountry, setBCountry] = useState(user?.billingAddress?.country || 'Netherlands');
  const [bCompany, setBCompany] = useState(user?.billingAddress?.company || '');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [statusErr, setStatusErr] = useState<string | null>(null);

  if (!isAuthenticated || !user) {
    return <Navigate to="/account/login" replace />;
  }

  async function saveProfile() {
    const result = await syncProfile({
      firstName,
      lastName,
      email,
      phone,
      shippingAddress: {
        address1: sAddress1,
        address2: sAddress2,
        city: sCity,
        province: sProvince,
        zip: sZip,
        country: sCountry,
        company: sCompany,
        phone,
      },
      billingAddress: {
        address1: bAddress1,
        address2: bAddress2,
        city: bCity,
        province: bProvince,
        zip: bZip,
        country: bCountry,
        company: bCompany,
        phone,
      },
    });
    if (!result.ok) {
      setStatusMsg(null);
      setStatusErr(result.message);
      return;
    }
    setStatusErr(null);
    setStatusMsg('Profile synced to Shopify successfully.');
  }

  return (
    <div className="min-h-screen bg-[#f7f8f6] py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3d8a28]">My account</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">Hi, {user.firstName}</h1>
        <p className="mt-2 text-sm text-gray-600">{user.email}</p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <User2 className="h-5 w-5 text-[#3d8a28]" />
            <h2 className="mt-3 font-semibold text-gray-900">Profile</h2>
            <p className="mt-1 text-sm text-gray-500">Manage your account details and addresses.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <Package className="h-5 w-5 text-[#3d8a28]" />
            <h2 className="mt-3 font-semibold text-gray-900">Orders</h2>
            <p className="mt-1 text-sm text-gray-500">Order history will appear here once connected.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <Settings className="h-5 w-5 text-[#3d8a28]" />
            <h2 className="mt-3 font-semibold text-gray-900">Checkout</h2>
            <p className="mt-1 text-sm text-gray-500">Ready to buy? proceed directly to checkout.</p>
            <Link to="/checkout" className="mt-3 inline-flex text-sm font-semibold text-[#2d6b24] hover:underline">
              Go to checkout
            </Link>
          </div>
        </div>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-gray-900">Profile and address sync</h2>
          <p className="mt-1 text-sm text-gray-500">This data syncs to Shopify customer profile and addresses.</p>
          {statusErr ? <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{statusErr}</p> : null}
          {statusMsg ? <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">{statusMsg}</p> : null}
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            <input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First name" className="h-11 rounded-lg border border-gray-300 px-3 text-sm" />
            <input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last name" className="h-11 rounded-lg border border-gray-300 px-3 text-sm" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="h-11 rounded-lg border border-gray-300 px-3 text-sm md:col-span-2" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="h-11 rounded-lg border border-gray-300 px-3 text-sm md:col-span-2" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Shipping address</h3>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <input value={sAddress1} onChange={(e) => setSAddress1(e.target.value)} placeholder="Address line 1" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={sAddress2} onChange={(e) => setSAddress2(e.target.value)} placeholder="Address line 2" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={sCity} onChange={(e) => setSCity(e.target.value)} placeholder="City" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={sProvince} onChange={(e) => setSProvince(e.target.value)} placeholder="Province / State" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={sZip} onChange={(e) => setSZip(e.target.value)} placeholder="Zip / Postal code" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={sCountry} onChange={(e) => setSCountry(e.target.value)} placeholder="Country" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={sCompany} onChange={(e) => setSCompany(e.target.value)} placeholder="Company (optional)" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Billing address</h3>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <input value={bAddress1} onChange={(e) => setBAddress1(e.target.value)} placeholder="Address line 1" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={bAddress2} onChange={(e) => setBAddress2(e.target.value)} placeholder="Address line 2" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={bCity} onChange={(e) => setBCity(e.target.value)} placeholder="City" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={bProvince} onChange={(e) => setBProvince(e.target.value)} placeholder="Province / State" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={bZip} onChange={(e) => setBZip(e.target.value)} placeholder="Zip / Postal code" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={bCountry} onChange={(e) => setBCountry(e.target.value)} placeholder="Country" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={bCompany} onChange={(e) => setBCompany(e.target.value)} placeholder="Company (optional)" className="h-10 rounded-lg border border-gray-300 px-3 text-sm" />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={saveProfile}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-gray-900 px-6 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Save and sync to Shopify
          </button>
        </section>
      </div>
    </div>
  );
}

