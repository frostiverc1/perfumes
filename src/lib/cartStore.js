import { useSyncExternalStore } from 'react';
import { clean, change } from './cart.js';

// Cart store, saved in localStorage when the browser allows it.
const KEY = 'cart';
const subs = new Set();
let cart = [];
const load = () => { try { cart = clean(JSON.parse(localStorage.getItem(KEY))); } catch { /* keep memory */ } };
const emit = () => subs.forEach((f) => f());
const save = (next) => { cart = next; try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* private window */ } emit(); };
export const add = (slug, ml, by) => save(change(cart, slug, ml, by));
export const clear = () => save([]);
load();
window.addEventListener('storage', () => { load(); emit(); });
export const useCart = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => cart);
