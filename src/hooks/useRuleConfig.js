import { useAuth } from '@/lib/AuthContext';
import { RULE } from '@/api/accountPreferences';
import useAccountPreference from './useAccountPreference';

export const DEFAULT_RULE_CONFIG = {
  categories: [
    { key: 'necessidades', label: 'Necessidades', percentage: 50, color: '#3b82f6' },
    { key: 'desejos', label: 'Desejos', percentage: 30, color: '#a855f7' },
    { key: 'patrimonio', label: 'Patrimônio', percentage: 20, color: '#6366f1' },
  ],
};

export default function useRuleConfig() {
  const { user } = useAuth();
  const pref = useAccountPreference(user.id, RULE);
  return { ...pref, config: pref.value ?? DEFAULT_RULE_CONFIG };
}
