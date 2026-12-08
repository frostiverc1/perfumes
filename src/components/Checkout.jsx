import '../styles/checkout.css';
import { useEffect, useLayoutEffect, useState } from 'react';
import { useAuth, useClerk } from '@clerk/react';
import { clear } from '../lib/cartStore.js';
import OrderReceipt from './OrderReceipt.jsx';

const STEPS = ['Verifying your payment', 'Confirming your order', 'Almost there…'];
const ORDER_STORAGE_KEY = 'notre-secret-last-order';
const returned = () => new URLSearchParams(location.search).get('session_id');
const stripCheckoutQuery = () => history.replaceState(null, '', `${location.pathname}#/cart`);

function readStoredOrder() {
  try {
    const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function storeOrder(order) {
  sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
}

function clearStoredOrder() {
  sessionStorage.removeItem(ORDER_STORAGE_KEY);
}

export default function Checkout({ lines, onReceiptChange }) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const clerk = useClerk();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(() => Boolean(returned()));
  const [confirmStep, setConfirmStep] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [order, setOrder] = useState(() => readStoredOrder());

  useEffect(() => {
    onReceiptChange?.(Boolean(order));
  }, [order, onReceiptChange]);

  useLayoutEffect(() => {
    delete document.documentElement.dataset.checkoutPending;
    const boot = document.getElementById('checkout-boot');
    if (boot) boot.hidden = true;
  }, []);

  const call = async (query, options = {}) => {
    const res = await fetch(`/api/checkout${query}`, { ...options, headers: { authorization: `Bearer ${await getToken()}` } });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  };

  useEffect(() => {
    if (!confirming || celebrate) return undefined;
    const timer = window.setInterval(() => {
      setConfirmStep((step) => Math.min(step + 1, STEPS.length - 1));
    }, 900);
    return () => window.clearInterval(timer);
  }, [confirming, celebrate]);

  useEffect(() => {
    const id = returned();
    if (isLoaded && !isSignedIn) setConfirming(false);
    if (!id || !isSignedIn) return undefined;

    setConfirmStep(0);
    setCelebrate(false);
    setError('');

    call(`?session_id=${encodeURIComponent(id)}`).then(({ paid, order: confirmed }) => {
      if (paid && confirmed) {
        clear();
        setOrder(confirmed);
        storeOrder(confirmed);
        setCelebrate(true);
        window.setTimeout(() => {
          stripCheckoutQuery();
          setCelebrate(false);
          setConfirming(false);
        }, 2400);
        return;
      }
      setError('That payment is not complete.');
      stripCheckoutQuery();
      setConfirming(false);
    }, (e) => {
      setError(e.message);
      stripCheckoutQuery();
      setConfirming(false);
    });
  }, [isLoaded, isSignedIn]);

  const pay = async () => {
    if (!isSignedIn) return clerk.openSignIn();
    setBusy(true);
    setError('');
    try {
      location.assign((await call('', { method: 'POST', body: JSON.stringify({ lines }) })).url);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  const dismissReceipt = () => {
    clearStoredOrder();
    setOrder(null);
  };

  const showOverlay = confirming || celebrate;

  if (order && !showOverlay) {
    return <OrderReceipt order={order} onContinueShopping={dismissReceipt} />;
  }

  return (
    <>
      {showOverlay && (
        <div className="checkout-overlay" role="dialog" aria-modal="true" aria-labelledby="checkout-status-title">
          <div className={`checkout-panel${celebrate ? ' checkout-panel--success' : ''}`}>
            {celebrate ? (
              <>
                <div className="checkout-success-mark" aria-hidden="true">
                  <svg className="tick tick--large" viewBox="0 0 24 24">
                    <circle className="tick__ring" cx="12" cy="12" r="10" pathLength="1" />
                    <path d="M7 12.5l3 3 7-7.5" pathLength="1" />
                  </svg>
                </div>
                <h2 id="checkout-status-title" className="checkout-panel__title">Order confirmed</h2>
                <p className="checkout-panel__hint muted">Preparing your summary…</p>
              </>
            ) : (
              <>
                <h2 id="checkout-status-title" className="checkout-panel__title">Processing your order</h2>
                <p className="checkout-panel__hint muted" role="status">Please keep this tab open for a moment.</p>
                <ol className="checkout-steps" aria-label="Checkout progress">
                  {STEPS.map((label, index) => {
                    const state = index < confirmStep ? 'done' : index === confirmStep ? 'active' : '';
                    return (
                      <li key={label} className={`checkout-step checkout-step--${state || 'pending'}`}>
                        <span className="checkout-step__icon" aria-hidden="true">
                          {index < confirmStep ? (
                            <svg className="tick" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" pathLength="1" /></svg>
                          ) : index === confirmStep ? (
                            <span className="spinner" />
                          ) : (
                            <span className="checkout-step__dot" />
                          )}
                        </span>
                        <span className="checkout-step__label">{label}</span>
                      </li>
                    );
                  })}
                </ol>
                <div
                  className="checkout-progress"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={STEPS.length}
                  aria-valuenow={confirmStep + 1}
                  aria-label="Confirming payment"
                >
                  <span className="checkout-progress__bar" style={{ '--progress': `${((confirmStep + 1) / STEPS.length) * 100}%` }} />
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {!showOverlay && lines.length > 0 && (
        <button className="btn btn--solid" type="button" disabled={!isLoaded || busy} onClick={pay}>
          {busy ? <><span className="spinner" aria-hidden="true" />Opening secure checkout…</> : isLoaded && !isSignedIn ? 'Sign in to check out' : 'Check out'}
        </button>
      )}

      {!showOverlay && error && (
        <p className="status checkout-inline-status" role="alert">
          {error}
        </p>
      )}
    </>
  );
}