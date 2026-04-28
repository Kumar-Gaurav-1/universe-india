import { useAuth } from '../context/AuthContext';
import { useShortlist as useBaseShortlist } from './useShortlist';

/**
 * Wrapper hook that automatically uses the current user's ID for shortlist storage.
 * This should be used throughout the app instead of useShortlist directly.
 */
export function useUserShortlist() {
    const { user } = useAuth();
    return useBaseShortlist(user?.id || null);
}

export default useUserShortlist;
