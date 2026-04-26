import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import type { Product } from '../lib/supabase';

export type CartLine = {
  id: string;
  slug: string;
  name: string;
  image_url: string;
  price: number;
  quantity: number;
  /** When set, cart links to this path instead of `/product/:slug` (e.g. configured kit PDPs). */
  itemHref?: string;
};

type FlyPayload = {
  key: number;
  src: string;
  x0: number;
  y0: number;
  w0: number;
  h0: number;
  x1: number;
  y1: number;
};

export type AddToCartOptions = {
  quantity?: number;
  itemHref?: string;
};

type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  subtotal: number;
  cartTargetRef: RefObject<HTMLDivElement>;
  addToCart: (product: Product, originElement?: HTMLElement | null, options?: AddToCartOptions) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeLine: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const FLY_THUMB = 56;

function FlyToCartOverlay({ fly, onComplete }: { fly: FlyPayload; onComplete: () => void }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const x0 = fly.x0 + fly.w0 / 2 - FLY_THUMB / 2;
  const y0 = fly.y0 + fly.h0 / 2 - FLY_THUMB / 2;
  const x1 = fly.x1 - FLY_THUMB / 2;
  const y1 = fly.y1 - FLY_THUMB / 2;

  useLayoutEffect(() => {
    const el = imgRef.current;
    if (!el) return;

    el.style.transform = `translate(${x0}px, ${y0}px) scale(1)`;
    el.style.opacity = '1';

    const id = requestAnimationFrame(() => {
      el.style.transition =
        'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.68s ease-out, box-shadow 0.68s ease-out';
      el.style.transform = `translate(${x1}px, ${y1}px) scale(0.18)`;
      el.style.opacity = '0.15';
    });

    const t = window.setTimeout(onComplete, 720);

    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(t);
    };
  }, [fly, onComplete, x0, y0, x1, y1]);

  return (
    <img
      ref={imgRef}
      src={fly.src}
      alt=""
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] h-14 w-14 rounded-lg object-cover shadow-xl ring-2 ring-white/90"
      style={{
        willChange: 'transform, opacity',
        transform: `translate(${x0}px, ${y0}px) scale(1)`,
        opacity: 1,
      }}
    />
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [fly, setFly] = useState<FlyPayload | null>(null);
  const cartTargetRef = useRef<HTMLDivElement>(null);

  const addToCart = useCallback((product: Product, originElement?: HTMLElement | null, options?: AddToCartOptions) => {
    const qty = Math.max(1, Math.min(99, Math.floor(options?.quantity ?? 1)));
    const itemHref = options?.itemHref;

    setItems((prev) => {
      const found = prev.find((l) => l.id === product.id);
      if (found) {
        return prev.map((l) =>
          l.id === product.id ? { ...l, quantity: l.quantity + qty } : l,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          image_url: product.image_url,
          price: product.price,
          quantity: qty,
          ...(itemHref ? { itemHref } : {}),
        },
      ];
    });

    const target = cartTargetRef.current;
    if (originElement && target) {
      const from = originElement.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      setFly({
        key: Date.now(),
        src: product.image_url,
        x0: from.left,
        y0: from.top,
        w0: from.width,
        h0: from.height,
        x1: to.left + to.width / 2,
        y1: to.top + to.height / 2,
      });
    }
  }, []);

  const clearFly = useCallback(() => setFly(null), []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity < 1) return prev.filter((l) => l.id !== productId);
      return prev.map((l) => (l.id === productId ? { ...l, quantity } : l));
    });
  }, []);

  const removeLine = useCallback((productId: string) => {
    setItems((prev) => prev.filter((l) => l.id !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((n, l) => n + l.quantity, 0);
    const subtotal = items.reduce((sum, l) => sum + l.price * l.quantity, 0);
    return {
      items,
      itemCount,
      subtotal,
      cartTargetRef,
      addToCart,
      setQuantity,
      removeLine,
      clearCart,
    };
  }, [items, addToCart, setQuantity, removeLine, clearCart]);

  return (
    <CartContext.Provider value={value}>
      {children}
      {fly ? <FlyToCartOverlay key={fly.key} fly={fly} onComplete={clearFly} /> : null}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
