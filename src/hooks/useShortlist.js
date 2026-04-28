import { useState, useEffect, useCallback, useMemo } from 'react';

const BASE_STORAGE_KEY = 'universe_shortlist';

/**
 * Get the storage key for a given user ID.
 * @param {string|null} userId - User ID or null for anonymous
 * @returns {string} Storage key
 */
function getStorageKey(userId) {
    return userId ? `${BASE_STORAGE_KEY}_${userId}` : BASE_STORAGE_KEY;
}

/**
 * Custom hook for managing university shortlist with localStorage persistence.
 * Supports user-specific shortlists when authenticated.
 * 
 * @param {string|null} userId - Current user's ID (from AuthContext) or null
 */
export function useShortlist(userId = null) {
    const storageKey = useMemo(() => getStorageKey(userId), [userId]);

    const [shortlist, setShortlist] = useState(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Reload shortlist when user changes (login/logout)
    useEffect(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            setShortlist(saved ? JSON.parse(saved) : []);
        } catch {
            setShortlist([]);
        }
    }, [storageKey]);

    // Persist to localStorage whenever shortlist changes
    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(shortlist));
        } catch (e) {
            console.warn('Failed to save shortlist to localStorage:', e);
        }
    }, [shortlist, storageKey]);

    // Listen for changes from other tabs/windows
    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === storageKey && e.newValue) {
                try {
                    setShortlist(JSON.parse(e.newValue));
                } catch {
                    // Ignore parse errors
                }
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [storageKey]);

    const addToShortlist = useCallback((universityId, notes = '') => {
        setShortlist(prev => {
            if (prev.some(item => item.id === universityId)) {
                return prev; // Already exists
            }
            return [
                ...prev,
                {
                    id: universityId,
                    addedAt: new Date().toISOString().split('T')[0],
                    priority: prev.length + 1,
                    notes
                }
            ];
        });
    }, []);

    const removeFromShortlist = useCallback((universityId) => {
        setShortlist(prev => {
            const filtered = prev.filter(item => item.id !== universityId);
            // Recalculate priorities
            return filtered.map((item, index) => ({
                ...item,
                priority: index + 1
            }));
        });
    }, []);

    const toggleShortlist = useCallback((universityId, notes = '') => {
        if (shortlist.some(item => item.id === universityId)) {
            removeFromShortlist(universityId);
        } else {
            addToShortlist(universityId, notes);
        }
    }, [shortlist, addToShortlist, removeFromShortlist]);

    const isShortlisted = useCallback((universityId) => {
        return shortlist.some(item => item.id === universityId);
    }, [shortlist]);

    const updatePriority = useCallback((universityId, direction) => {
        setShortlist(prev => {
            const index = prev.findIndex(item => item.id === universityId);
            if (index === -1) return prev;

            const newIndex = direction === 'up' ? index - 1 : index + 1;
            if (newIndex < 0 || newIndex >= prev.length) return prev;

            const newList = [...prev];
            [newList[index], newList[newIndex]] = [newList[newIndex], newList[index]];
            return newList.map((item, i) => ({ ...item, priority: i + 1 }));
        });
    }, []);

    const updateNotes = useCallback((universityId, notes) => {
        setShortlist(prev =>
            prev.map(item =>
                item.id === universityId ? { ...item, notes } : item
            )
        );
    }, []);

    const updateApplicationStatus = useCallback((universityId, status) => {
        setShortlist(prev =>
            prev.map(item =>
                item.id === universityId
                    ? { ...item, applicationStatus: status, statusUpdatedAt: new Date().toISOString() }
                    : item
            )
        );
    }, []);

    const clearShortlist = useCallback(() => {
        setShortlist([]);
    }, []);

    return {
        shortlist,
        addToShortlist,
        removeFromShortlist,
        toggleShortlist,
        isShortlisted,
        updatePriority,
        updateNotes,
        updateApplicationStatus,
        clearShortlist,
        count: shortlist.length
    };
}

// Export a simple helper to get shortlist from storage (for non-hook contexts)
export function getStoredShortlist(userId = null) {
    try {
        const storageKey = getStorageKey(userId);
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

