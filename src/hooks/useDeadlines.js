import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

// Default deadlines for new/anonymous users
const DEFAULT_DEADLINES = [
    { id: 1, title: 'JEE Advanced Registration', date: '2026-01-20', type: 'exam', notes: '' },
    { id: 2, title: 'BITSAT Application', date: '2026-02-15', type: 'application', notes: '' },
    { id: 3, title: 'JEE Advanced Exam', date: '2026-05-25', type: 'exam', notes: '' },
    { id: 4, title: 'JoSAA Counselling Round 1', date: '2026-06-10', type: 'counselling', notes: '' },
    { id: 5, title: 'Tata Trust Scholarship', date: '2026-03-31', type: 'scholarship', notes: '' }
];

const STORAGE_KEY_PREFIX = 'universe_deadlines';

export function useDeadlines() {
    const { user, isAuthenticated } = useAuth();
    const [deadlines, setDeadlines] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Get storage key based on user
    const getStorageKey = useCallback(() => {
        if (isAuthenticated && user?.id) {
            return `${STORAGE_KEY_PREFIX}_${user.id}`;
        }
        return STORAGE_KEY_PREFIX;
    }, [isAuthenticated, user?.id]);

    // Load deadlines on mount and user change
    useEffect(() => {
        setIsLoading(true);
        try {
            const key = getStorageKey();
            const saved = localStorage.getItem(key);
            if (saved) {
                setDeadlines(JSON.parse(saved));
            } else {
                // Initialize with defaults for new users
                setDeadlines(DEFAULT_DEADLINES);
                localStorage.setItem(key, JSON.stringify(DEFAULT_DEADLINES));
            }
        } catch (e) {
            console.warn('Failed to load deadlines:', e);
            setDeadlines(DEFAULT_DEADLINES);
        }
        setIsLoading(false);
    }, [getStorageKey]);

    // Save deadlines to storage
    const saveDeadlines = useCallback((newDeadlines) => {
        const key = getStorageKey();
        localStorage.setItem(key, JSON.stringify(newDeadlines));
        setDeadlines(newDeadlines);
    }, [getStorageKey]);

    // Add a new deadline
    const addDeadline = useCallback((deadline) => {
        const newDeadline = {
            ...deadline,
            id: Date.now(),
            createdAt: new Date().toISOString()
        };
        const updated = [...deadlines, newDeadline].sort((a, b) =>
            new Date(a.date) - new Date(b.date)
        );
        saveDeadlines(updated);
        return newDeadline;
    }, [deadlines, saveDeadlines]);

    // Update an existing deadline
    const updateDeadline = useCallback((id, updates) => {
        const updated = deadlines.map(d =>
            d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d
        ).sort((a, b) => new Date(a.date) - new Date(b.date));
        saveDeadlines(updated);
    }, [deadlines, saveDeadlines]);

    // Remove a deadline
    const removeDeadline = useCallback((id) => {
        const updated = deadlines.filter(d => d.id !== id);
        saveDeadlines(updated);
    }, [deadlines, saveDeadlines]);

    // Get upcoming deadlines (within N days)
    const getUpcoming = useCallback((days = 14) => {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() + days);
        return deadlines.filter(d => {
            const date = new Date(d.date);
            return date >= new Date() && date <= cutoff;
        });
    }, [deadlines]);

    // Get days until a deadline
    const getDaysUntil = useCallback((dateStr) => {
        const date = new Date(dateStr);
        const today = new Date();
        const days = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
        return Math.max(0, days);
    }, []);

    // Request browser notification permission
    const requestNotificationPermission = useCallback(async () => {
        if (!('Notification' in window)) {
            return false;
        }
        if (Notification.permission === 'granted') {
            return true;
        }
        if (Notification.permission !== 'denied') {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }
        return false;
    }, []);

    // Schedule a notification for a deadline
    const scheduleReminder = useCallback(async (deadlineId, daysBefore = 1) => {
        const deadline = deadlines.find(d => d.id === deadlineId);
        if (!deadline) return false;

        const hasPermission = await requestNotificationPermission();
        if (!hasPermission) {
            alert('Please enable notifications in your browser settings to receive reminders.');
            return false;
        }

        const reminderDate = new Date(deadline.date);
        reminderDate.setDate(reminderDate.getDate() - daysBefore);
        const now = new Date();

        if (reminderDate <= now) {
            // Deadline is already past or reminder time has passed
            new Notification('UniVerse India Reminder', {
                body: `${deadline.title} is due in ${getDaysUntil(deadline.date)} day(s)!`,
                icon: '/favicon.ico'
            });
        } else {
            // Schedule for later (simplified - in production you'd use service workers)
            const delay = reminderDate.getTime() - now.getTime();
            setTimeout(() => {
                new Notification('UniVerse India Reminder', {
                    body: `${deadline.title} is due tomorrow!`,
                    icon: '/favicon.ico'
                });
            }, delay);
            alert(`Reminder set for ${reminderDate.toLocaleDateString()}!`);
        }
        return true;
    }, [deadlines, requestNotificationPermission, getDaysUntil]);

    return {
        deadlines,
        isLoading,
        addDeadline,
        updateDeadline,
        removeDeadline,
        getUpcoming,
        getDaysUntil,
        scheduleReminder,
        requestNotificationPermission
    };
}
