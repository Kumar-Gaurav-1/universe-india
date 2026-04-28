import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icon } from '../components/Icon';
import './Profile.css';

const STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
    'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal'
];

const STREAMS = ['Engineering', 'Medical', 'Management', 'Science', 'Arts & Humanities', 'Law'];
const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS'];
const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];
const CITIES = [
    'Ahmedabad', 'Bangalore', 'Chennai', 'Delhi', 'Hyderabad', 'Kolkata',
    'Mumbai', 'Pune', 'Jaipur', 'Lucknow', 'Chandigarh', 'Bhopal'
];

export default function Profile() {
    const { user, isAuthenticated, isLoading, updateProfile, logout, changePassword, deleteAccount, exportUserData } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    // Password change modal
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
    const [passwordError, setPasswordError] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState('');

    // Delete account modal
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deletePassword, setDeletePassword] = useState('');
    const [deleteError, setDeleteError] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        profile: {
            jeeMainRank: '',
            jeeAdvancedRank: '',
            gateScore: '',
            catPercentile: '',
            neetRank: '',
            class12Percentage: '',
            stream: '',
            category: '',
            gender: '',
            homeState: '',
            preferredCities: []
        },
        preferences: {
            budgetMax: ''
        }
    });

    // Initialize form data when user loads
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                profile: {
                    jeeMainRank: user.profile?.jeeMainRank || '',
                    jeeAdvancedRank: user.profile?.jeeAdvancedRank || '',
                    gateScore: user.profile?.gateScore || '',
                    catPercentile: user.profile?.catPercentile || '',
                    neetRank: user.profile?.neetRank || '',
                    class12Percentage: user.profile?.class12Percentage || '',
                    stream: user.profile?.stream || 'Engineering',
                    category: user.profile?.category || 'General',
                    gender: user.profile?.gender || '',
                    homeState: user.profile?.homeState || '',
                    preferredCities: user.profile?.preferredCities || []
                },
                preferences: {
                    budgetMax: user.preferences?.budgetMax || ''
                }
            });
        }
    }, [user]);

    // Calculate profile completeness
    const calculateCompleteness = () => {
        const fields = [
            formData.name,
            formData.profile.homeState,
            formData.profile.category,
            formData.profile.stream,
            formData.profile.gender,
            formData.profile.class12Percentage,
            formData.preferences.budgetMax
        ];
        // At least one rank/score should be filled
        const hasRank = formData.profile.jeeMainRank ||
            formData.profile.jeeAdvancedRank ||
            formData.profile.gateScore ||
            formData.profile.catPercentile ||
            formData.profile.neetRank;

        const filledCount = fields.filter(f => f && f !== '').length + (hasRank ? 1 : 0);
        const totalFields = fields.length + 1; // +1 for rank field group
        return Math.round((filledCount / totalFields) * 100);
    };

    const completeness = calculateCompleteness();

    if (isLoading) {
        return (
            <div className="profile-page">
                <div className="container">
                    <div className="loading-state">Loading...</div>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    const initials = user.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    const handleSave = async () => {
        setIsSaving(true);
        setSaveMessage('');

        try {
            updateProfile({
                name: formData.name,
                profile: {
                    jeeMainRank: formData.profile.jeeMainRank ? parseInt(formData.profile.jeeMainRank) : null,
                    jeeAdvancedRank: formData.profile.jeeAdvancedRank ? parseInt(formData.profile.jeeAdvancedRank) : null,
                    gateScore: formData.profile.gateScore ? parseInt(formData.profile.gateScore) : null,
                    catPercentile: formData.profile.catPercentile ? parseFloat(formData.profile.catPercentile) : null,
                    neetRank: formData.profile.neetRank ? parseInt(formData.profile.neetRank) : null,
                    class12Percentage: formData.profile.class12Percentage ? parseFloat(formData.profile.class12Percentage) : null,
                    stream: formData.profile.stream,
                    category: formData.profile.category,
                    gender: formData.profile.gender || null,
                    homeState: formData.profile.homeState,
                    preferredCities: formData.profile.preferredCities
                },
                preferences: {
                    budgetMax: formData.preferences.budgetMax ? parseInt(formData.preferences.budgetMax) : 2000000
                }
            });
            setSaveMessage('Profile saved successfully!');
            setIsEditing(false);
        } catch (err) {
            setSaveMessage('Failed to save profile');
        } finally {
            setIsSaving(false);
            setTimeout(() => setSaveMessage(''), 3000);
        }
    };

    const handleCancel = () => {
        // Reset form to current user data
        setFormData({
            name: user.name || '',
            profile: {
                jeeMainRank: user.profile?.jeeMainRank || '',
                jeeAdvancedRank: user.profile?.jeeAdvancedRank || '',
                class12Percentage: user.profile?.class12Percentage || '',
                stream: user.profile?.stream || 'Engineering',
                category: user.profile?.category || 'General',
                gender: user.profile?.gender || '',
                homeState: user.profile?.homeState || ''
            },
            preferences: {
                budgetMax: user.preferences?.budgetMax || ''
            }
        });
        setIsEditing(false);
    };

    // Handle password change
    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setPasswordError('');
        setPasswordSuccess('');

        if (passwordData.new !== passwordData.confirm) {
            setPasswordError('New passwords do not match');
            return;
        }

        if (passwordData.new.length < 6) {
            setPasswordError('New password must be at least 6 characters');
            return;
        }

        try {
            await changePassword(passwordData.current, passwordData.new);
            setPasswordSuccess('Password changed successfully!');
            setPasswordData({ current: '', new: '', confirm: '' });
            setTimeout(() => {
                setShowPasswordModal(false);
                setPasswordSuccess('');
            }, 2000);
        } catch (err) {
            setPasswordError(err.message);
        }
    };

    // Handle account deletion
    const handleDeleteAccount = async (e) => {
        e.preventDefault();
        setDeleteError('');
        setIsDeleting(true);

        try {
            await deleteAccount(deletePassword);
            // Will redirect due to auth state change
        } catch (err) {
            setDeleteError(err.message);
            setIsDeleting(false);
        }
    };

    // Handle data export
    const handleExportData = () => {
        try {
            exportUserData();
            setSaveMessage('Data exported successfully!');
            setTimeout(() => setSaveMessage(''), 3000);
        } catch (err) {
            setSaveMessage('Failed to export data');
            setTimeout(() => setSaveMessage(''), 3000);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="profile-page">
            <div className="container">
                <header className="profile-header">
                    <h1 className="text-display-2">My Profile</h1>
                    <p className="text-body-large text-secondary-color">
                        Manage your account and preferences
                    </p>
                </header>

                {saveMessage && (
                    <div className={`save-message ${saveMessage.includes('success') ? 'success' : 'error'}`}>
                        {saveMessage}
                    </div>
                )}

                {/* Profile Completeness Indicator */}
                <div className="profile-completeness">
                    <div className="completeness-header">
                        <span className="completeness-label">Profile Completeness</span>
                        <span className="completeness-value">{completeness}%</span>
                    </div>
                    <div className="progress">
                        <div
                            className="progress-bar"
                            style={{
                                width: `${completeness}%`,
                                backgroundColor: completeness >= 80 ? 'var(--accent-success)' :
                                    completeness >= 50 ? 'var(--accent-warning)' :
                                        'var(--accent-danger)'
                            }}
                        ></div>
                    </div>
                    {completeness < 100 && (
                        <p className="completeness-hint text-caption">
                            Complete your profile to get personalized recommendations
                        </p>
                    )}
                </div>

                <div className="profile-content">
                    {/* Profile Card */}
                    <section className="profile-card main-card">
                        <div className="profile-avatar-section">
                            <div className="profile-avatar-large">
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.name} />
                                ) : (
                                    <span>{initials}</span>
                                )}
                            </div>
                            <div className="profile-main-info">
                                {isEditing ? (
                                    <input
                                        type="text"
                                        className="input name-input"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Your name"
                                    />
                                ) : (
                                    <h2 className="profile-name-large">{user.name}</h2>
                                )}
                                <p className="profile-email-display">{user.email}</p>
                                <p className="profile-joined">Joined {formatDate(user.createdAt)}</p>
                            </div>
                        </div>

                        {!isEditing ? (
                            <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                                Edit Profile
                            </button>
                        ) : (
                            <div className="edit-actions">
                                <button className="btn btn-secondary" onClick={handleCancel} disabled={isSaving}>
                                    Cancel
                                </button>
                                <button className="btn btn-primary" onClick={handleSave} disabled={isSaving}>
                                    {isSaving ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        )}
                    </section>

                    {/* Academic Profile */}
                    <section className="profile-card">
                        <h3 className="card-title">Academic Profile</h3>

                        <div className="profile-fields">
                            <div className="field-group">
                                <label>JEE Main Rank (All India)</label>
                                {isEditing ? (
                                    <input
                                        type="number"
                                        className="input"
                                        value={formData.profile.jeeMainRank}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, jeeMainRank: e.target.value }
                                        })}
                                        placeholder="e.g., 5000"
                                    />
                                ) : (
                                    <span className="field-value">
                                        {user.profile?.jeeMainRank?.toLocaleString() || 'Not set'}
                                    </span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>JEE Advanced Rank (All India)</label>
                                {isEditing ? (
                                    <input
                                        type="number"
                                        className="input"
                                        value={formData.profile.jeeAdvancedRank}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, jeeAdvancedRank: e.target.value }
                                        })}
                                        placeholder="e.g., 500"
                                    />
                                ) : (
                                    <span className="field-value">
                                        {user.profile?.jeeAdvancedRank?.toLocaleString() || 'Not set'}
                                    </span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>GATE Score (for M.Tech)</label>
                                {isEditing ? (
                                    <input
                                        type="number"
                                        className="input"
                                        value={formData.profile.gateScore}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, gateScore: e.target.value }
                                        })}
                                        placeholder="e.g., 650"
                                    />
                                ) : (
                                    <span className="field-value">
                                        {user.profile?.gateScore || 'Not set'}
                                    </span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>CAT Percentile (for MBA)</label>
                                {isEditing ? (
                                    <input
                                        type="number"
                                        className="input"
                                        min="0"
                                        max="100"
                                        step="0.01"
                                        value={formData.profile.catPercentile}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, catPercentile: e.target.value }
                                        })}
                                        placeholder="e.g., 99.5"
                                    />
                                ) : (
                                    <span className="field-value">
                                        {user.profile?.catPercentile ? `${user.profile.catPercentile}%` : 'Not set'}
                                    </span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>NEET Rank (for Medical)</label>
                                {isEditing ? (
                                    <input
                                        type="number"
                                        className="input"
                                        value={formData.profile.neetRank}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, neetRank: e.target.value }
                                        })}
                                        placeholder="e.g., 1500"
                                    />
                                ) : (
                                    <span className="field-value">
                                        {user.profile?.neetRank?.toLocaleString() || 'Not set'}
                                    </span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>Class 12 Percentage</label>
                                {isEditing ? (
                                    <input
                                        type="number"
                                        className="input"
                                        min="0"
                                        max="100"
                                        step="0.1"
                                        value={formData.profile.class12Percentage}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, class12Percentage: e.target.value }
                                        })}
                                        placeholder="e.g., 92"
                                    />
                                ) : (
                                    <span className="field-value">
                                        {user.profile?.class12Percentage ? `${user.profile.class12Percentage}%` : 'Not set'}
                                    </span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>Preferred Stream</label>
                                {isEditing ? (
                                    <select
                                        className="input"
                                        value={formData.profile.stream}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, stream: e.target.value }
                                        })}
                                    >
                                        {STREAMS.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                ) : (
                                    <span className="field-value">{user.profile?.stream || 'Not set'}</span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>Category</label>
                                {isEditing ? (
                                    <select
                                        className="input"
                                        value={formData.profile.category}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, category: e.target.value }
                                        })}
                                    >
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                ) : (
                                    <span className="field-value">{user.profile?.category || 'Not set'}</span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>Home State</label>
                                {isEditing ? (
                                    <select
                                        className="input"
                                        value={formData.profile.homeState}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, homeState: e.target.value }
                                        })}
                                    >
                                        <option value="">Select state</option>
                                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                ) : (
                                    <span className="field-value">{user.profile?.homeState || 'Not set'}</span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>Budget (₹/year)</label>
                                {isEditing ? (
                                    <input
                                        type="number"
                                        className="input"
                                        value={formData.preferences.budgetMax}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            preferences: { ...formData.preferences, budgetMax: e.target.value }
                                        })}
                                        placeholder="e.g., 500000"
                                    />
                                ) : (
                                    <span className="field-value">
                                        {user.preferences?.budgetMax
                                            ? `₹${(user.preferences.budgetMax / 100000).toFixed(1)}L`
                                            : 'Not set'}
                                    </span>
                                )}
                            </div>

                            <div className="field-group">
                                <label>Preferred Cities</label>
                                {isEditing ? (
                                    <div className="cities-select">
                                        {CITIES.map(city => (
                                            <button
                                                key={city}
                                                type="button"
                                                className={`pill ${formData.profile.preferredCities.includes(city) ? 'active' : ''}`}
                                                onClick={() => {
                                                    const current = formData.profile.preferredCities;
                                                    const newCities = current.includes(city)
                                                        ? current.filter(c => c !== city)
                                                        : [...current, city];
                                                    setFormData({
                                                        ...formData,
                                                        profile: { ...formData.profile, preferredCities: newCities }
                                                    });
                                                }}
                                            >
                                                {city}
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <span className="field-value">
                                        {user.profile?.preferredCities?.length > 0
                                            ? user.profile.preferredCities.join(', ')
                                            : 'Not set'}
                                    </span>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Account Actions */}
                    <section className="profile-card danger-zone">
                        <h3 className="card-title">Account</h3>
                        <p className="card-description">
                            Manage your account settings and data
                        </p>
                        <div className="account-actions" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowPasswordModal(true)}
                            >
                                <Icon name="settings" size={14} /> Change Password
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={handleExportData}
                            >
                                <Icon name="document" size={14} /> Export My Data
                            </button>
                            <button className="btn btn-outline btn-danger" onClick={logout}>
                                <Icon name="arrowRightOnRectangle" size={14} /> Logout
                            </button>
                            <hr style={{ border: 'none', borderTop: '1px solid rgba(255,69,58,0.2)', margin: '0.5rem 0' }} />
                            <button
                                className="btn btn-outline btn-danger"
                                onClick={() => setShowDeleteModal(true)}
                            >
                                <Icon name="xMark" size={14} /> Delete Account
                            </button>
                            <p style={{ fontSize: '0.75rem', color: '#86868b', marginTop: '0.25rem' }}>
                                Account deletion is permanent and complies with DPDP Act.
                            </p>
                        </div>
                    </section>
                </div>

                {/* Password Change Modal */}
                {showPasswordModal && (
                    <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
                        <div className="modal-content" onClick={e => e.stopPropagation()}>
                            <h3>Change Password</h3>
                            <form onSubmit={handlePasswordChange}>
                                {passwordError && (
                                    <div className="modal-error">{passwordError}</div>
                                )}
                                {passwordSuccess && (
                                    <div className="modal-success">{passwordSuccess}</div>
                                )}
                                <div className="form-group">
                                    <label>Current Password</label>
                                    <input
                                        type="password"
                                        value={passwordData.current}
                                        onChange={e => setPasswordData(p => ({ ...p, current: e.target.value }))}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>New Password</label>
                                    <input
                                        type="password"
                                        value={passwordData.new}
                                        onChange={e => setPasswordData(p => ({ ...p, new: e.target.value }))}
                                        required
                                        minLength={6}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Confirm New Password</label>
                                    <input
                                        type="password"
                                        value={passwordData.confirm}
                                        onChange={e => setPasswordData(p => ({ ...p, confirm: e.target.value }))}
                                        required
                                    />
                                </div>
                                <div className="modal-actions">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowPasswordModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        Update Password
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Delete Account Modal */}
                {showDeleteModal && (
                    <div className="modal-overlay" onClick={() => setShowDeleteModal(false)}>
                        <div className="modal-content danger" onClick={e => e.stopPropagation()}>
                            <h3><Icon name="bell" size={20} /> Delete Account</h3>
                            <p style={{ color: '#86868b', marginBottom: 'var(--space-4)' }}>
                                This action is <strong>permanent</strong> and cannot be undone.
                                All your data including shortlists, preferences, and deadlines will be deleted.
                            </p>
                            <form onSubmit={handleDeleteAccount}>
                                {deleteError && (
                                    <div className="modal-error">{deleteError}</div>
                                )}
                                <div className="form-group">
                                    <label>Enter your password to confirm</label>
                                    <input
                                        type="password"
                                        value={deletePassword}
                                        onChange={e => setDeletePassword(e.target.value)}
                                        required
                                        placeholder="Your password"
                                    />
                                </div>
                                <div className="modal-actions">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-danger" disabled={isDeleting}>
                                        {isDeleting ? 'Deleting...' : 'Delete My Account'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
