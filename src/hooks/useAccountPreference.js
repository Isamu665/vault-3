import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { loadPreference, savePreference, preferenceKey } from '@/api/accountPreferences';

export default function useAccountPreference(userId, name) {
  const client = useQueryClient();
  const queryKey = preferenceKey(userId, name);
  const query = useQuery({ queryKey, enabled: Boolean(userId), queryFn: () => loadPreference(userId, name),
    refetchOnWindowFocus: 'always', refetchInterval: 30000 });
  const mutation = useMutation({ mutationFn: value => savePreference(userId, name, value),
    onSuccess: async () => { await client.invalidateQueries({ queryKey }); } });
  return { value: query.data, loading: query.isPending, saving: mutation.isPending,
    readError: query.error, error: query.error || mutation.error, save: mutation.mutateAsync };
}
