import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

type AuthUser = {
  firstName: string;
  lastName: string;
  email: string;
  shopifyCustomerId?: string;
  phone?: string;
  shippingAddress?: AddressForm;
  billingAddress?: AddressForm;
  shopifyShippingAddressId?: string;
  shopifyBillingAddressId?: string;
};

type RegisterPayload = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

type AddressForm = {
  address1?: string;
  address2?: string;
  city?: string;
  province?: string;
  zip?: string;
  country?: string;
  company?: string;
  phone?: string;
};

type ProfileSyncPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  shippingAddress?: AddressForm;
  billingAddress?: AddressForm;
};

type AuthResult = { ok: true } | { ok: false; message: string };

type LoginApiResponse = {
  ok: true;
  customerAccessToken: string;
  customerAccessTokenExpiresAt?: string | null;
  user: {
    shopifyCustomerId: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
  };
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  register: (payload: RegisterPayload) => Promise<AuthResult>;
  syncProfile: (payload: ProfileSyncPayload) => Promise<AuthResult>;
  signOut: () => void;
};

const AUTH_USER_KEY = 'zonvia.auth.user';
const AUTH_CUSTOMER_ACCESS_TOKEN_KEY = 'zonvia.auth.shopify_customer_access_token';
const AUTH_CUSTOMER_ACCESS_TOKEN_EXPIRES_AT_KEY = 'zonvia.auth.shopify_customer_access_token_expires_at';

const AuthContext = createContext<AuthContextValue | null>(null);

function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function applyAuthSession(data: LoginApiResponse['user'], accessToken: string, expiresAt?: string | null) {
  const activeUser: AuthUser = {
    firstName: data.firstName || '',
    lastName: data.lastName || '',
    email: data.email || '',
    phone: data.phone || '',
    shopifyCustomerId: data.shopifyCustomerId || '',
  };
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(activeUser));
  localStorage.setItem(AUTH_CUSTOMER_ACCESS_TOKEN_KEY, accessToken);
  if (expiresAt) {
    localStorage.setItem(AUTH_CUSTOMER_ACCESS_TOKEN_EXPIRES_AT_KEY, expiresAt);
  } else {
    localStorage.removeItem(AUTH_CUSTOMER_ACCESS_TOKEN_EXPIRES_AT_KEY);
  }
  return activeUser;
}

function clearAuthSession() {
  localStorage.removeItem(AUTH_USER_KEY);
  localStorage.removeItem(AUTH_CUSTOMER_ACCESS_TOKEN_KEY);
  localStorage.removeItem(AUTH_CUSTOMER_ACCESS_TOKEN_EXPIRES_AT_KEY);
}

async function parseApiErrorMessage(response: Response, fallback: string) {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      const data = await response.json();
      if (typeof data?.error === 'string' && data.error) return data.error;
      if (typeof data?.message === 'string' && data.message) return data.message;
      return `${fallback} (HTTP ${response.status})`;
    } catch {
      return `${fallback} (HTTP ${response.status})`;
    }
  }

  try {
    const text = await response.text();
    if (text) {
      const cleaned = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      if (cleaned) return `${fallback} (HTTP ${response.status}): ${cleaned.slice(0, 220)}`;
    }
  } catch {
    // ignore
  }
  return `${fallback} (HTTP ${response.status})`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => loadUser());

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      signIn: async (email, password) => {
        const normalized = email.trim().toLowerCase();
        if (!normalized.includes('@')) return { ok: false, message: 'Please enter a valid email address.' };
        if (!password) return { ok: false, message: 'Please enter your password.' };

        try {
          const response = await fetch('/api/customers/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: normalized, password }),
          });
          if (!response.ok) {
            const msg = await parseApiErrorMessage(response, 'Sign-in request failed');
            return { ok: false, message: msg };
          }
          const data = await response.json();
          if (!data?.ok || !data?.customerAccessToken || !data?.user?.shopifyCustomerId) {
            return { ok: false, message: data?.error || 'Sign-in response was invalid.' };
          }

          const activeUser = applyAuthSession(data.user, data.customerAccessToken, data.customerAccessTokenExpiresAt);
          setUser(activeUser);
          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unknown network error.';
          return { ok: false, message: `Network error while signing in: ${message}` };
        }
      },
      register: async ({ firstName, lastName, email, password }) => {
        const normalized = email.trim().toLowerCase();
        if (!normalized.includes('@')) return { ok: false, message: 'Please enter a valid email address.' };
        if (password.length < 8) return { ok: false, message: 'Password must be at least 8 characters.' };

        try {
          const response = await fetch('/api/customers/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              firstName: firstName.trim(),
              lastName: lastName.trim(),
              email: normalized,
              password,
            }),
          });
          const data = await response.json();
          if (!response.ok) {
            return { ok: false, message: data?.error || 'Failed to create customer account.' };
          }

          const loginResponse = await fetch('/api/customers/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: normalized, password }),
          });
          if (!loginResponse.ok) {
            const msg = await parseApiErrorMessage(loginResponse, 'Account created, but sign-in failed');
            return { ok: false, message: msg };
          }
          const loginData = await loginResponse.json();
          if (!loginData?.ok || !loginData?.customerAccessToken || !loginData?.user?.shopifyCustomerId) {
            return { ok: false, message: loginData?.error || 'Account created, but sign-in response was invalid.' };
          }
          const activeUser = applyAuthSession(loginData.user, loginData.customerAccessToken, loginData.customerAccessTokenExpiresAt);
          setUser(activeUser);

          if (data?.shopifyShippingAddressId || data?.shopifyBillingAddressId) {
            const currentRaw = localStorage.getItem(AUTH_USER_KEY);
            const current = currentRaw ? (JSON.parse(currentRaw) as AuthUser) : null;
            if (current) {
              const updated: AuthUser = {
                ...current,
                ...(data?.shopifyShippingAddressId ? { shopifyShippingAddressId: data.shopifyShippingAddressId } : {}),
                ...(data?.shopifyBillingAddressId ? { shopifyBillingAddressId: data.shopifyBillingAddressId } : {}),
              };
              setUser(updated);
              localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
            }
          }

          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unknown network error.';
          return { ok: false, message: `Network error while creating your account: ${message}` };
        }
      },
      syncProfile: async (payload) => {
        const current = user;
        if (!current) return { ok: false, message: 'Please sign in first.' };
        if (!current.shopifyCustomerId) return { ok: false, message: 'Missing Shopify customer link for this user.' };
        try {
          const response = await fetch('/api/customers/sync-profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              shopifyCustomerId: current.shopifyCustomerId,
              shopifyShippingAddressId: current.shopifyShippingAddressId,
              shopifyBillingAddressId: current.shopifyBillingAddressId,
              ...payload,
            }),
          });
          const data = await response.json();
          if (!response.ok) {
            return { ok: false, message: data?.error || 'Failed to sync customer profile.' };
          }

          const updatedUser: AuthUser = {
            ...current,
            ...payload,
            shopifyShippingAddressId: data?.shopifyShippingAddressId || current.shopifyShippingAddressId,
            shopifyBillingAddressId: data?.shopifyBillingAddressId || current.shopifyBillingAddressId,
          };
          setUser(updatedUser);
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updatedUser));
          return { ok: true };
        } catch {
          return { ok: false, message: 'Network error while syncing profile.' };
        }
      },
      signOut: () => {
        setUser(null);
        clearAuthSession();
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
