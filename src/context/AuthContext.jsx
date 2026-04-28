import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'universe_auth';
const USERS_KEY = 'universe_users';

// Generate unique user ID
const generateUserId = () => `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Secure password hashing using Web Crypto API with PBKDF2
const hashPassword = async (password, salt = null) => {
    const encoder = new TextEncoder();
    const passwordData = encoder.encode(password);

    // Generate or use provided salt
    if (!salt) {
        const saltArray = new Uint8Array(16);
        crypto.getRandomValues(saltArray);
        salt = Array.from(saltArray).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    const saltData = encoder.encode(salt);

    // Import password as key material
    const keyMaterial = await crypto.subtle.importKey(
        'raw',
        passwordData,
        'PBKDF2',
        false,
        ['deriveBits']
    );

    // Derive key using PBKDF2
    const derivedBits = await crypto.subtle.deriveBits(
        {
            name: 'PBKDF2',
            salt: saltData,
            iterations: 100000,
            hash: 'SHA-256'
        },
        keyMaterial,
        256
    );

    // Convert to hex string
    const hashArray = Array.from(new Uint8Array(derivedBits));
    const hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    return { hash, salt };
};

// Verify password against stored hash
const verifyPassword = async (password, storedHash, salt) => {
    const { hash } = await hashPassword(password, salt);
    return hash === storedHash;
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const [authModalTab, setAuthModalTab] = useState('login');

    // Load user from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const userData = JSON.parse(saved);
                setUser(userData);
            }
        } catch (e) {
            console.warn('Failed to load auth state:', e);
        }
        setIsLoading(false);
    }, []);

    // Save user to localStorage when it changes
    useEffect(() => {
        if (user) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
            } catch (e) {
                console.warn('Failed to save auth state:', e);
            }
        }
    }, [user]);

    // Get all registered users
    const getUsers = useCallback(() => {
        try {
            const saved = localStorage.getItem(USERS_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch {
            return {};
        }
    }, []);

    // Save user to users database
    const saveUser = useCallback((userData) => {
        const users = getUsers();
        users[userData.email.toLowerCase()] = userData;
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }, [getUsers]);

    // Login function (async for secure password verification)
    const login = useCallback(async (email, password) => {
        const users = getUsers();
        const normalizedEmail = email.toLowerCase();
        const foundUser = users[normalizedEmail];

        if (!foundUser) {
            throw new Error('No account found with this email');
        }

        // Verify password using secure hash
        const isValid = await verifyPassword(password, foundUser.passwordHash, foundUser.passwordSalt);
        if (!isValid) {
            throw new Error('Incorrect password');
        }

        // Migrate anonymous shortlist to user account
        const anonymousShortlist = localStorage.getItem('universe_shortlist');
        if (anonymousShortlist && !localStorage.getItem(`universe_shortlist_${foundUser.id}`)) {
            localStorage.setItem(`universe_shortlist_${foundUser.id}`, anonymousShortlist);
        }

        setUser(foundUser);
        setAuthModalOpen(false);
        return foundUser;
    }, [getUsers]);

    // Signup function (async for secure password hashing)
    const signup = useCallback(async (userData) => {
        const users = getUsers();
        const normalizedEmail = userData.email.toLowerCase();

        if (users[normalizedEmail]) {
            throw new Error('An account with this email already exists');
        }

        // Generate secure password hash with salt
        const { hash, salt } = await hashPassword(userData.password);

        const newUser = {
            id: generateUserId(),
            email: normalizedEmail,
            name: userData.name,
            passwordHash: hash,
            passwordSalt: salt,
            avatar: null,
            createdAt: new Date().toISOString(),
            profile: {
                jeeRank: userData.jeeRank || null,
                jeeMainRank: userData.jeeMainRank || null,
                jeeAdvancedRank: userData.jeeAdvancedRank || null,
                class12Percentage: userData.class12Percentage || null,
                stream: userData.stream || 'Engineering',
                category: userData.category || 'General',
                gender: userData.gender || null,
                homeState: userData.homeState || null
            },
            preferences: {
                budgetMin: 0,
                budgetMax: userData.budget || 2000000,
                preferredLocations: [],
                preferredCategories: []
            }
        };

        saveUser(newUser);

        // Migrate anonymous shortlist
        const anonymousShortlist = localStorage.getItem('universe_shortlist');
        if (anonymousShortlist) {
            localStorage.setItem(`universe_shortlist_${newUser.id}`, anonymousShortlist);
        }

        setUser(newUser);
        setAuthModalOpen(false);
        return newUser;
    }, [getUsers, saveUser]);

    // Logout function
    const logout = useCallback(() => {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
    }, []);

    // Update profile
    const updateProfile = useCallback((updates) => {
        if (!user) return;

        const updatedUser = {
            ...user,
            ...updates,
            profile: {
                ...user.profile,
                ...(updates.profile || {})
            },
            preferences: {
                ...user.preferences,
                ...(updates.preferences || {})
            }
        };

        saveUser(updatedUser);
        setUser(updatedUser);
        return updatedUser;
    }, [user, saveUser]);

    // Change password (DPDP compliance)
    const changePassword = useCallback(async (currentPassword, newPassword) => {
        if (!user) throw new Error('Not logged in');

        const users = getUsers();
        const storedUser = users[user.email.toLowerCase()];

        if (!storedUser) throw new Error('User not found');

        // Verify current password
        const isValid = await verifyPassword(currentPassword, storedUser.passwordHash, storedUser.passwordSalt);
        if (!isValid) {
            throw new Error('Current password is incorrect');
        }

        // Generate new password hash
        const { hash, salt } = await hashPassword(newPassword);

        const updatedUser = {
            ...storedUser,
            passwordHash: hash,
            passwordSalt: salt,
            passwordChangedAt: new Date().toISOString()
        };

        saveUser(updatedUser);
        setUser(updatedUser);
        return true;
    }, [user, getUsers, saveUser]);

    // Delete account (DPDP compliance)
    const deleteAccount = useCallback(async (password) => {
        if (!user) throw new Error('Not logged in');

        const users = getUsers();
        const storedUser = users[user.email.toLowerCase()];

        if (!storedUser) throw new Error('User not found');

        // Verify password before deletion
        const isValid = await verifyPassword(password, storedUser.passwordHash, storedUser.passwordSalt);
        if (!isValid) {
            throw new Error('Password is incorrect');
        }

        // Remove user from users database
        delete users[user.email.toLowerCase()];
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        // Remove user's shortlist
        localStorage.removeItem(`universe_shortlist_${user.id}`);

        // Remove user's deadlines
        localStorage.removeItem(`universe_deadlines_${user.id}`);

        // Clear current session
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);

        return true;
    }, [user, getUsers]);

    // Export user data (DPDP compliance)
    const exportUserData = useCallback(() => {
        if (!user) throw new Error('Not logged in');

        const userData = {
            account: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt
            },
            profile: user.profile,
            preferences: user.preferences,
            shortlist: JSON.parse(localStorage.getItem(`universe_shortlist_${user.id}`) || '[]'),
            deadlines: JSON.parse(localStorage.getItem(`universe_deadlines_${user.id}`) || '[]'),
            exportedAt: new Date().toISOString()
        };

        // Create and download JSON file
        const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `universe-india-data-${user.id}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        return userData;
    }, [user]);

    // Open auth modal
    const openAuthModal = useCallback((tab = 'login') => {
        setAuthModalTab(tab);
        setAuthModalOpen(true);
    }, []);

    // Close auth modal
    const closeAuthModal = useCallback(() => {
        setAuthModalOpen(false);
    }, []);

    const value = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        changePassword,
        deleteAccount,
        exportUserData,
        authModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        setAuthModalTab
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;
