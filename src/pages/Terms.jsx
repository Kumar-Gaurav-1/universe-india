import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import './PrivacyPolicy.css';

export default function Terms() {
    return (
        <div className="legal-page">
            <div className="container container-md">
                <header className="legal-header">
                    <h1>Terms of Service</h1>
                    <p className="legal-date">Last updated: January 15, 2026</p>
                </header>

                <article className="legal-content">
                    <section className="legal-section">
                        <h2>1. Acceptance of Terms</h2>
                        <p>
                            By accessing or using UniVerse India ("Service"), you agree to be bound
                            by these Terms of Service. If you disagree with any part of these terms,
                            you may not access the Service.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>2. Description of Service</h2>
                        <p>
                            UniVerse India is an educational information platform that provides:
                        </p>
                        <ul>
                            <li>University comparison and research tools</li>
                            <li>Cost calculation and ROI analysis</li>
                            <li>Scholarship discovery and eligibility matching</li>
                            <li>Decision-making assistance tools</li>
                            <li>Verified student experiences and reviews</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>3. User Accounts</h2>
                        <h3>3.1 Registration</h3>
                        <p>
                            You may use the Service without creating an account. Creating an account
                            enables additional features such as saving preferences, shortlists, and deadlines.
                        </p>

                        <h3>3.2 Account Security</h3>
                        <p>
                            You are responsible for maintaining the confidentiality of your password
                            and for all activities that occur under your account. You must notify us
                            immediately of any unauthorized use.
                        </p>

                        <h3>3.3 Account Termination</h3>
                        <p>
                            You may delete your account at any time from your Profile settings.
                            We reserve the right to suspend or terminate accounts that violate these terms.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>4. Data Accuracy Disclaimer</h2>
                        <div className="legal-warning">
                            <strong><Icon name="bell" size={16} /> Important Notice</strong>
                            <p>
                                While we strive for accuracy, the information provided on UniVerse India
                                is for informational purposes only. We strongly recommend:
                            </p>
                            <ul>
                                <li>Verifying all data with official university sources</li>
                                <li>Checking official admission portals for cutoffs and deadlines</li>
                                <li>Confirming fee structures directly with institutions</li>
                                <li>Cross-referencing placement data with official reports</li>
                            </ul>
                        </div>
                        <p>
                            Our confidence grades (A, B, C, D, F) indicate data reliability but are
                            not guarantees of accuracy.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>5. User Responsibilities</h2>
                        <p>You agree not to:</p>
                        <ul>
                            <li>Provide false or misleading information</li>
                            <li>Use the Service for any unlawful purpose</li>
                            <li>Attempt to manipulate rankings or comparison results</li>
                            <li>Scrape, copy, or redistribute our content without permission</li>
                            <li>Submit fake reviews or stories</li>
                            <li>Interfere with the proper functioning of the Service</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>6. User-Generated Content</h2>
                        <h3>6.1 Story Submissions</h3>
                        <p>
                            By submitting stories or reviews, you grant us a non-exclusive, royalty-free
                            license to display, modify, and distribute your content on the platform.
                        </p>

                        <h3>6.2 Content Standards</h3>
                        <p>User-submitted content must:</p>
                        <ul>
                            <li>Be truthful and based on genuine experience</li>
                            <li>Not contain defamatory, obscene, or illegal content</li>
                            <li>Not infringe on intellectual property rights</li>
                            <li>Not include spam, advertisements, or solicitations</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>7. Intellectual Property</h2>
                        <p>
                            The Service and its original content (excluding user-generated content),
                            features, and functionality are owned by UniVerse India and are protected
                            by copyright, trademark, and other intellectual property laws.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>8. Limitation of Liability</h2>
                        <p>
                            To the maximum extent permitted by law, UniVerse India shall not be liable
                            for any indirect, incidental, special, consequential, or punitive damages
                            resulting from:
                        </p>
                        <ul>
                            <li>Your use or inability to use the Service</li>
                            <li>Any decisions made based on information from the Service</li>
                            <li>Unauthorized access to your data</li>
                            <li>Errors or inaccuracies in content</li>
                        </ul>
                        <p>
                            <strong>
                                Educational and career decisions should be made after thorough research
                                and consultation with appropriate advisors.
                            </strong>
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>9. Indemnification</h2>
                        <p>
                            You agree to indemnify and hold harmless UniVerse India, its affiliates,
                            and their respective officers, directors, and employees from any claims,
                            damages, or expenses arising from your use of the Service or violation
                            of these terms.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>10. Modifications to Terms</h2>
                        <p>
                            We reserve the right to modify these terms at any time. Changes will be
                            effective immediately upon posting to the Service. Continued use after
                            modifications constitutes acceptance of the new terms.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>11. Governing Law</h2>
                        <p>
                            These Terms shall be governed by and construed in accordance with the
                            laws of India, without regard to its conflict of law provisions. Any
                            disputes shall be subject to the exclusive jurisdiction of courts in
                            New Delhi, India.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>12. Contact</h2>
                        <p>
                            For questions about these Terms of Service, please contact us through
                            our <Link to="/contact">Contact page</Link> or email legal@universeindia.in.
                        </p>
                    </section>
                </article>

                <div className="legal-footer">
                    <Link to="/privacy" className="btn btn-secondary">← Privacy Policy</Link>
                    <Link to="/" className="btn btn-ghost">Back to Home →</Link>
                </div>
            </div>
        </div>
    );
}
