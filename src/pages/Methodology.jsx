import { Link } from 'react-router-dom';
import { universities } from '../data/universities';
import './PrivacyPolicy.css';

export default function Methodology() {
    // Calculate actual stats
    const totalUniversities = universities.length;
    const totalStates = new Set(universities.map(u => u.state)).size;
    const highConfidenceCount = universities.filter(u =>
        u.stats?.placementRate?.confidence === 'A' || u.stats?.placementRate?.confidence === 'B'
    ).length;

    return (
        <div className="legal-page">
            <div className="container container-md">
                <header className="legal-header">
                    <h1>Our Methodology</h1>
                    <p className="legal-date">How we collect, verify, and present data</p>
                </header>

                <article className="legal-content">
                    <section className="legal-section">
                        <h2>1. Our Mission</h2>
                        <p>
                            UniVerse India exists to bring transparency to higher education decisions.
                            Every number on our platform is intended to be traceable to a source. We
                            believe families deserve complete, verifiable information before making
                            decisions that can cost ₹5-25 lakhs.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>2. Data Sources</h2>
                        <p>We collect data from multiple sources, prioritized by reliability:</p>

                        <h3>Primary Sources (Highest Reliability)</h3>
                        <ul>
                            <li>Official university annual reports</li>
                            <li>NIRF (National Institutional Ranking Framework) submissions</li>
                            <li>AISHE (All India Survey of Higher Education) data</li>
                            <li>Official admission brochures and fee circulars</li>
                            <li>RTI (Right to Information) responses</li>
                        </ul>

                        <h3>Secondary Sources</h3>
                        <ul>
                            <li>Verified placement reports from student committees</li>
                            <li>Official social media announcements</li>
                            <li>News coverage from reputed publications</li>
                        </ul>

                        <h3>Tertiary Sources</h3>
                        <ul>
                            <li>Alumni surveys and testimonials</li>
                            <li>Student community forums (verified)</li>
                            <li>Third-party aggregators (cross-referenced)</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>3. Confidence Grades</h2>
                        <p>
                            Every data point on UniVerse India has a confidence grade indicating
                            how reliable we consider it:
                        </p>

                        <div style={{ display: 'grid', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-3)',
                                padding: 'var(--space-3)',
                                background: 'rgba(16, 185, 129, 0.1)',
                                borderRadius: 'var(--radius-md)'
                            }}>
                                <span style={{
                                    background: '#10b981',
                                    color: 'white',
                                    padding: '4px 12px',
                                    borderRadius: '4px',
                                    fontWeight: 'bold'
                                }}>A</span>
                                <span><strong>Verified from official source</strong> — Data from NIRF, RTI, or official reports</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-3)',
                                padding: 'var(--space-3)',
                                background: 'rgba(59, 130, 246, 0.1)',
                                borderRadius: 'var(--radius-md)'
                            }}>
                                <span style={{
                                    background: '#3b82f6',
                                    color: 'white',
                                    padding: '4px 12px',
                                    borderRadius: '4px',
                                    fontWeight: 'bold'
                                }}>B</span>
                                <span><strong>Multiple credible sources</strong> — Cross-verified from 2+ reliable sources</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-3)',
                                padding: 'var(--space-3)',
                                background: 'rgba(245, 158, 11, 0.1)',
                                borderRadius: 'var(--radius-md)'
                            }}>
                                <span style={{
                                    background: '#f59e0b',
                                    color: 'white',
                                    padding: '4px 12px',
                                    borderRadius: '4px',
                                    fontWeight: 'bold'
                                }}>C</span>
                                <span><strong>Single credible source</strong> — From one reliable source, not independently verified</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-3)',
                                padding: 'var(--space-3)',
                                background: 'rgba(239, 68, 68, 0.1)',
                                borderRadius: 'var(--radius-md)'
                            }}>
                                <span style={{
                                    background: '#ef4444',
                                    color: 'white',
                                    padding: '4px 12px',
                                    borderRadius: '4px',
                                    fontWeight: 'bold'
                                }}>D/F</span>
                                <span><strong>Unverified / Estimated</strong> — User reports, estimates, or outdated data</span>
                            </div>
                        </div>
                    </section>

                    <section className="legal-section">
                        <h2>4. Current Coverage</h2>
                        <p>As of today, our database includes:</p>
                        <ul>
                            <li><strong>{totalUniversities} Universities</strong> with detailed profiles</li>
                            <li><strong>{totalStates} States</strong> represented</li>
                            <li><strong>{highConfidenceCount} Universities</strong> with A/B confidence placement data</li>
                        </ul>
                        <p>
                            We are continuously expanding our coverage. Priority is given to institutions
                            with the highest student interest and data availability.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>5. What We Don't Do</h2>
                        <ul>
                            <li><strong>We don't accept payment for rankings.</strong> Universities cannot pay to improve their position.</li>
                            <li><strong>We don't use single-number rankings.</strong> Different universities excel in different areas.</li>
                            <li><strong>We don't hide unfavorable data.</strong> If placement rates are low, we show them.</li>
                            <li><strong>We don't use "highest package" as a metric.</strong> It's statistically meaningless.</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>6. Limitations & Disclaimers</h2>
                        <div className="legal-warning">
                            <strong>Important Limitations</strong>
                            <ul>
                                <li>Data may be 6-18 months old depending on reporting cycles</li>
                                <li>Cutoffs change annually based on exam difficulty and seat availability</li>
                                <li>Placement statistics often exclude students who opt out or pursue higher studies</li>
                                <li>Some universities don't publish detailed breakdowns</li>
                            </ul>
                        </div>
                        <p>
                            Always verify critical information directly with the institution before
                            making admission decisions.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>7. Report Errors</h2>
                        <p>
                            Found incorrect data on our platform? Please help us improve by
                            reporting it through our <Link to="/contact">Contact page</Link>.
                        </p>
                        <p>
                            When reporting, please include:
                        </p>
                        <ul>
                            <li>The university and specific data point</li>
                            <li>The correct value with source link</li>
                            <li>Any supporting documentation</li>
                        </ul>
                    </section>
                </article>

                <div className="legal-footer">
                    <Link to="/about" className="btn btn-secondary">← About Us</Link>
                    <Link to="/contact" className="btn btn-ghost">Contact Us →</Link>
                </div>
            </div>
        </div>
    );
}
