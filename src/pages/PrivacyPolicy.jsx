import { Link } from 'react-router-dom';
import './PrivacyPolicy.css';

export default function PrivacyPolicy() {
    return (
        <div className="legal-page">
            <div className="container container-md">
                <header className="legal-header">
                    <h1>Privacy Policy</h1>
                    <p className="legal-date">Last updated: January 15, 2026</p>
                </header>

                <article className="legal-content">
                    <section className="legal-section">
                        <h2>1. Introduction</h2>
                        <p>
                            UniVerse India ("we", "us", "our") is committed to protecting your privacy
                            and complying with the Digital Personal Data Protection Act, 2023 (DPDP Act).
                            This Privacy Policy explains how we collect, use, store, and protect your
                            personal information.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>2. Data We Collect</h2>
                        <h3>2.1 Information You Provide</h3>
                        <ul>
                            <li><strong>Account Information:</strong> Name, email address, password (securely hashed)</li>
                            <li><strong>Academic Details:</strong> JEE/NEET/CAT ranks, Class 12 percentage, stream, category</li>
                            <li><strong>Preferences:</strong> Budget range, preferred locations, shortlisted universities</li>
                            <li><strong>Custom Content:</strong> Deadline reminders, notes, submitted stories</li>
                        </ul>

                        <h3>2.2 Automatically Collected Information</h3>
                        <p>
                            We do not use cookies or third-party tracking. All data is stored locally
                            in your browser's localStorage and is not transmitted to external servers.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>3. How We Use Your Data</h2>
                        <p>Your data is used exclusively to:</p>
                        <ul>
                            <li>Personalize university recommendations based on your academic profile</li>
                            <li>Calculate scholarship eligibility matching</li>
                            <li>Save your university shortlist and preferences</li>
                            <li>Send deadline reminder notifications (browser-based only)</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>4. Data Storage</h2>
                        <p>
                            <strong>Local Storage Only:</strong> All your personal data is stored in your
                            browser's localStorage. We do not operate backend servers that store personal data.
                        </p>
                        <p>
                            This means your data stays on your device. Clearing browser data will permanently
                            delete your information.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>5. Your Rights Under DPDP Act</h2>
                        <p>As a Data Principal, you have the right to:</p>
                        <ul>
                            <li>
                                <strong>Access Your Data:</strong> View all data we store about you
                                via your <Link to="/profile">Profile</Link> page
                            </li>
                            <li>
                                <strong>Export Your Data:</strong> Download all your data as a JSON file
                                from your Profile settings
                            </li>
                            <li>
                                <strong>Correct Your Data:</strong> Edit any incorrect information
                                in your Profile
                            </li>
                            <li>
                                <strong>Delete Your Data:</strong> Permanently delete your account
                                and all associated data from your Profile settings
                            </li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>6. Data Sharing</h2>
                        <p>
                            <strong>We do not share, sell, or transfer your personal data to any third party.</strong>
                        </p>
                        <p>
                            Since all data is stored locally in your browser, we have no access to
                            transmit it externally.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>7. Data Security</h2>
                        <p>We implement the following security measures:</p>
                        <ul>
                            <li>Passwords are hashed using PBKDF2 with SHA-256 (100,000 iterations)</li>
                            <li>Unique cryptographic salt for each password</li>
                            <li>No plaintext password storage</li>
                            <li>Password verification required for account deletion</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>8. Children's Privacy</h2>
                        <p>
                            Our service is intended for students aged 16 and above who are preparing
                            for higher education decisions. We do not knowingly collect data from
                            children under 16 without parental consent.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>9. Changes to This Policy</h2>
                        <p>
                            We may update this Privacy Policy periodically. Changes will be indicated
                            by the "Last updated" date at the top of this page.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>10. Contact Us</h2>
                        <p>
                            For privacy-related questions or to exercise your DPDP rights, please
                            contact us through our <Link to="/contact">Contact page</Link>.
                        </p>
                        <p>
                            <strong>Data Protection Officer:</strong> privacy@universeindia.in
                        </p>
                    </section>
                </article>

                <div className="legal-footer">
                    <Link to="/" className="btn btn-secondary">← Back to Home</Link>
                    <Link to="/terms" className="btn btn-ghost">Terms of Service →</Link>
                </div>
            </div>
        </div>
    );
}
