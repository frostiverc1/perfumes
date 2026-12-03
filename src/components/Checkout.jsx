import '../styles/checkout.css';
import { useEffect, useState } from 'react';
import { useAuth, useClerk } from '@clerk/react';
import { clear } from '../lib/cartStore.js';

const PAID = 'Payment received. Thank you.';
const returned = () => new URLSearchParams(location.search).get('session_id');

export default function Checkout({ lines }) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const clerk = useClerk();
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  // True from the first render after Stripe sends the buyer back, so the wait is never silent.
  const [confirming, setConfirming] = useState(() => Boolean(returned()));

  const call = async (query, options = {}) => {
    const res = await fetch(`/api/checkout${query}`, { ...options, headers: { authorization: `Bearer ${await getToken()}` } });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  };

  // Back from Stripe: ask the server whether it was really paid before emptying the cart.
  useEffect(() => {
    const id = returned();
    if (isLoaded && !isSignedIn) setConfirming(false);
    if (!id || !isSignedIn) return;
    call(`?session_id=${encodeURIComponent(id)}`).then(({ paid }) => {
      if (paid) clear();
      setNote(paid ? PAID : 'That payment is not complete.');
      history.replaceState(null, '', `${location.pathname}#/cart`);
    }, (e) => setNote(e.message)).finally(() => setConfirming(false));
  }, [isLoaded, isSignedIn]);

  const pay = async () => {
    if (!isSignedIn) return clerk.openSignIn();
    setBusy(true);
    setNote('');
    try {
      location.assign((await call('', { method: 'POST', body: JSON.stringify({ lines }) })).url);
    } catch (e) {
      setNote(e.message);
      setBusy(false);
    }
  };

  return (
    <>
      {confirming && <p className="status" role="status"><span className="spinner" aria-hidden="true" />Confirming your payment</p>}
      {/* No pay button while confirming, so nobody pays twice. */}
      {!confirming && lines.length > 0 && (
        <button className="btn btn--solid" type="button" disabled={!isLoaded || busy} onClick={pay}>
          {busy ? <><span className="spinner" aria-hidden="true" />Opening checkout</> : isLoaded && !isSignedIn ? 'Sign in to check out' : 'Check out'}
        </button>
      )}
      <p className="status" aria-live="polite">
        {note === PAID && <svg className="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" pathLength="1" /></svg>}
        {note}
      </p>
    </>
  );
}
