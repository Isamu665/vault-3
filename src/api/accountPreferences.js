import { requireBackend } from './supabase';
import { normalizePreferences } from '@/lib/dataTransfer/preferences.mjs';

export const RULE = 'rule_50_30_20_config';
export const CONSENT = 'assistant_consent_v1';
export const preferenceKey = (userId, name) => ['account-preference', userId, name];

export function normalizeRule(value) {
  const rule = normalizePreferences({ localStorage: { [RULE]: value } })[RULE];
  if (!rule) return null;
  return { categories: rule.categories.map(category => category.key === 'potencial_sobra'
    ? { ...category, key: 'patrimonio', label: 'Patrimônio' } : category) };
}

export async function savePreference(userId, name, value, initializeOnly = false) {
  const { error } = await requireBackend().from('account_preferences').upsert(
    { user_id: userId, name, value }, { onConflict: 'user_id,name', ignoreDuplicates: initializeOnly });
  if (error) throw error;
}

export async function loadPreference(userId, name) {
  const read = async () => {
    const { data, error } = await requireBackend().from('account_preferences')
      .select('value').eq('user_id', userId).eq('name', name).maybeSingle();
    if (error) throw error;
    return data?.value ?? null;
  };
  const value = await read();
  if (name !== RULE) return value;
  if (value !== null) return normalizeRule(value);
  const key = RULE + ':' + userId;
  let legacy;
  try { legacy = normalizeRule(JSON.parse(localStorage.getItem(key))); } catch { return null; }
  if (!legacy) return null;
  // The previous version also wrote this unmodified default on every device.
  const defaults = { necessidades: 50, desejos: 30, patrimonio: 20 };
  if (legacy.categories.length === 3 && legacy.categories.every(c => defaults[c.key] === c.percentage)) return null;
  await savePreference(userId, RULE, legacy, true);
  const saved = normalizeRule(await read());
  if (saved) { try { localStorage.removeItem(key); } catch { /* Cloud copy is authoritative. */ } }
  return saved;
}
