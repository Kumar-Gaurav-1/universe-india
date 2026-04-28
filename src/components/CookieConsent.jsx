import { useState, useEffect } from 'react';
import './CookieConsent.css';

export default function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        // Check if user has already accepted cookies
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            // Delay showing the banner for better UX
            const timer = setTimeout(() => setShowBanner(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const acceptAll = () => {
        localStorage.setItem('cookie-consent', JSON.stringify({
            essential: true,
            analytics: true,
            preferences: true,
            acceptedAt: new Date().toISOString()
        }));
        setShowBanner(false);
    };

    const acceptEssential = () => {
        localStorage.setItem('cookie-consent', JSON.stringify({
            essential: true,
            analytics: false,
            preferences: false,
            acceptedAt: new Date().toISOString()
        }));
        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <div className="cookie-consent" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-desc">
            <div className="cookie-content">
                <div className="cookie-icon">🍪</div>
                <div className="cookie-text">
                    <h3 id="cookie-title">We value your privacy</h3>
                    <p id="cookie-desc">
                        We use cookies to enhance your browsing experience, save your preferences, and analyze site traffic.
                        By clicking "Accept All", you consent to our use of cookies.
                        <a href="/privacy" className="cookie-link">Learn more in our Privacy Policy</a>
                    </p>
                </div>
                <div className="cookie-actions">
                    <button
                        className="btn btn-secondary btn-sm"
                        onClick={acceptEssential}
                        aria-label="Accept only essential cookies"
                    >
                        Essential Only
                    </button>
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={acceptAll}
                        aria-label="Accept all cookies"
                    >
                        Accept All
                    </button>
                </div>
            </div>
        </div>
    );
}
