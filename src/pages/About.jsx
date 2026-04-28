import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icon } from '../components/Icon';
import './About.css';

export default function About() {
    const { isAuthenticated, openAuthModal } = useAuth();

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container container-md">
                    <p className="about-eyebrow">Our Mission</p>
                    <h1 className="about-title">
                        Every number<br />deserves a source.
                    </h1>
                    <p className="about-subtitle">
                        We're building the truth layer for Indian higher education —
                        because families deserve complete information before making
                        ₹25 lakh decisions.
                    </p>
                </div>
            </section>

            {/* The Shift Section */}
            <section className="about-section">
                <div className="container container-md">
                    <div className="section-badge">The Shift</div>
                    <h2 className="section-headline">
                        Information asymmetry has become untenable.
                    </h2>
                    <div className="section-content">
                        <p>
                            The internet democratized access to information, but not clarity.
                            Students now have more data than ever — rankings, brochures, YouTube
                            reviews — yet feel <strong>more confused, not less</strong>.
                        </p>
                        <p>
                            Families stake their life savings on inflated placement numbers.
                            Cost comparisons ignore living expenses that vary 3x between cities.
                            Rankings change methodology every year, but are treated as absolute truth.
                        </p>
                        <p>
                            The gap between marketing promises and ground reality has never been wider.
                        </p>
                    </div>
                </div>
            </section>

            {/* The Enemy Section */}
            <section className="about-section dark">
                <div className="container container-md">
                    <div className="section-badge">The Enemy</div>
                    <h2 className="section-headline">
                        "Trust the rank. Trust the brochure."
                    </h2>
                    <div className="enemy-grid">
                        <div className="enemy-card">
                            <span className="enemy-quote">"Higher rank = better outcome"</span>
                            <p className="enemy-truth">
                                A rank 50 college in Bangalore may offer better CS opportunities
                                than rank 20 elsewhere. Context matters.
                            </p>
                        </div>
                        <div className="enemy-card">
                            <span className="enemy-quote">"All IITs are the same"</span>
                            <p className="enemy-truth">
                                Placement rates vary from 82% to 97%. Median packages differ by ₹10+ lakh.
                                Not all IITs are equal.
                            </p>
                        </div>
                        <div className="enemy-card">
                            <span className="enemy-quote">"Placement rates tell the whole story"</span>
                            <p className="enemy-truth">
                                What's the sample size? Are opt-outs counted? What's the median vs average?
                                Headlines hide the truth.
                            </p>
                        </div>
                        <div className="enemy-card">
                            <span className="enemy-quote">"Published numbers are accurate"</span>
                            <p className="enemy-truth">
                                Self-reported data, cherry-picked stats, outdated figures.
                                Without verification, numbers are just marketing.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Belief Section */}
            <section className="about-section belief">
                <div className="container container-md">
                    <div className="section-badge light">Our Belief</div>
                    <h2 className="section-headline light">
                        Transparency isn't optional.<br />It's the entire point.
                    </h2>
                    <div className="belief-points">
                        <div className="belief-point">
                            <span className="belief-icon"><Icon name="link" size={24} /></span>
                            <div className="belief-text">
                                <h3>Every claim links to its source</h3>
                                <p>Click any number to see where it came from. Official reports, RTI responses, verified alumni — never "trust us."</p>
                            </div>
                        </div>
                        <div className="belief-point">
                            <span className="belief-icon"><Icon name="analytics" size={24} /></span>
                            <div className="belief-text">
                                <h3>Confidence grades show reliability</h3>
                                <p>From A (multiple verified sources) to F (unverified). We show low-confidence data anyway, because hiding it would be worse.</p>
                            </div>
                        </div>
                        <div className="belief-point">
                            <span className="belief-icon"><Icon name="calculator" size={24} /></span>
                            <div className="belief-text">
                                <h3>True costs include everything</h3>
                                <p>Hostel, mess, city living, hidden fees. Your real 4-year investment, not just tuition.</p>
                            </div>
                        </div>
                        <div className="belief-point">
                            <span className="belief-icon"><Icon name="arrowUp" size={24} /></span>
                            <div className="belief-text">
                                <h3>Placements show the full picture</h3>
                                <p>Sample sizes, percentiles, median vs average, opt-out rates. Not just the headline "highest package."</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section className="about-section">
                <div className="container container-md">
                    <div className="section-badge">Why Us</div>
                    <h2 className="section-headline">
                        Built by students who lived this confusion.
                    </h2>
                    <div className="section-content">
                        <p>
                            We went through JEE counseling. We saw friends make ₹20 lakh decisions
                            based on rumors and decade-old perceptions. We spent hours in Telegram
                            groups trying to separate truth from marketing.
                        </p>
                        <p>
                            <strong>We built the tool we wish existed.</strong>
                        </p>
                        <p>
                            We're not outside observers with a business plan. We're insiders
                            who understand the stakes — because we've lived them.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="about-cta">
                <div className="container container-md">
                    <h2 className="cta-headline">Ready to make an informed decision?</h2>
                    <p className="cta-subtitle">
                        35 universities. 21 states. Every number with a source.
                    </p>
                    <div className="cta-buttons">
                        <Link to="/universities" className="btn btn-primary btn-lg">
                            Explore Universities
                        </Link>
                        {!isAuthenticated && (
                            <button
                                className="btn btn-secondary btn-lg"
                                onClick={() => openAuthModal('signup')}
                            >
                                Create Free Account
                            </button>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
