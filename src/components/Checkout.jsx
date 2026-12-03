import { useEffect, useState } from 'react';
import { useAuth, useClerk } from '@clerk/react';
import { clear } from '../lib/cartStore.js';

const returned = () => new URLSearchParams(location.search).get('session_id');

export default function Checkout({ lines }) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const clerk = useClerk();
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const call = async (query, options = {}) => {
    const res = await fetch(`/api/checkout${query}`, { ...options, headers: { authorization: `Bearer ${await getToken()}` } });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  };

  // Back from Stripe: ask the server whether it was really paid before emptying the cart.
  useEffect(() => {
    const id = returned();
    if (!id || !isSignedIn) return;
    call(`?session_id=${encodeURIComponent(id)}`).then(({ paid }) => {
      if (paid) clear();
      setNote(paid ? 'Payment received. Thank you.' : 'That payment is not complete.');
      history.replaceState(null, '', `${location.pathname}#/cart`);
    }, (e) => setNote(e.message));
  }, [isSignedIn]);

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
      {lines.length > 0 && (
        <button className="btn btn--solid" type="button" disabled={!isLoaded || busy} onClick={pay}>
          {isLoaded && !isSignedIn ? 'Sign in to check out' : 'Check out'}
        </button>
      )}
      <p className="status" aria-live="polite">{note}</p>
    </>
  );
}
