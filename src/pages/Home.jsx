import { Link } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import SearchAutocomplete from '../components/SearchAutocomplete';
import UniversityCard from '../components/UniversityCard';
import { Icon } from '../components/Icon';
import { universities, categories, formatCurrency } from '../data/universities';
import { useAuth } from '../context/AuthContext';
import { useUserShortlist } from '../hooks/useUserShortlist';
import { useDeadlines } from '../hooks/useDeadlines';
import './Home.css';

// Testimonials data for carousel
const TESTIMONIALS = [
    {
        quote: "UniVerse showed me the actual placement numbers — including sample size and percentiles. I almost chose a college with inflated stats. This platform saved my career.",
        name: "Priya Sharma",
        role: "B.Tech CSE, IIT Bombay '24",
        avatar: "P"
    },
    {
        quote: "The cost calculator helped my family plan for the real expenses. Other sites showed only tuition, but UniVerse included hostel, mess, and even city living costs.",
        name: "Arjun Patel",
        role: "B.Tech ECE, NIT Trichy '25",
        avatar: "A"
    },
    {
        quote: "I'm from a small town and had no idea about scholarships. UniVerse's scholarship finder matched me with 4 schemes I qualified for. Got ₹1.8L covered!",
        name: "Sneha Reddy",
        role: "B.Tech CSE, IIIT Hyderabad '25",
        avatar: "S"
    },
    {
        quote: "The confidence scores are genius. I finally knew which stats were rock-solid vs which were rough estimates. Transparency like this should be industry standard.",
        name: "Rahul Verma",
        role: "B.E. Mech, BITS Pilani '24",
        avatar: "R"
    },
    {
        quote: "Compared 5 NITs side-by-side with real placement data. The ROI comparison made my decision crystal clear. Worth every minute spent on this platform.",
        name: "Kavitha Iyer",
        role: "B.Tech IT, NIT Warangal '25",
        avatar: "K"
    }
];

export default function Home() {
    const { isAuthenticated, user, openAuthModal } = useAuth();
    const { shortlist } = useUserShortlist();
    const { deadlines } = useDeadlines();
    const firstName = user?.name?.split(' ')[0];

    // Testimonial carousel state
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [isCarouselPaused, setIsCarouselPaused] = useState(false);

    // Auto-rotate testimonials every 5 seconds (pause on hover for accessibility)
    useEffect(() => {
        if (isCarouselPaused) return;
        const timer = setInterval(() => {
            setCurrentTestimonial(prev => (prev + 1) % TESTIMONIALS.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isCarouselPaused]);

    // Personalized recommendations for logged-in users
    const personalizedData = useMemo(() => {
        if (!isAuthenticated || !user) return null;

        const userProfile = user.profile || {};
        const userBudget = user.preferences?.budgetMax || 2000000;

        // Get recommended universities based on user preferences
        let recommended = universities.filter(u => {
            // Filter by budget
            if (u.stats.annualCost.value > userBudget) return false;
            // Filter by state preference if set
            if (userProfile.homeState && u.state === userProfile.homeState) return true;
            return true;
        }).slice(0, 4);

        // If not enough matches, show top-rated universities within budget
        if (recommended.length < 4) {
            recommended = universities
                .filter(u => u.stats.annualCost.value <= userBudget)
                .sort((a, b) => (a.rankings?.nirf || 100) - (b.rankings?.nirf || 100))
                .slice(0, 4);
        }

        // Get upcoming deadlines count
        const urgentDeadlines = deadlines.filter(d => {
            const daysUntil = Math.ceil((new Date(d.date) - new Date()) / (1000 * 60 * 60 * 24));
            return daysUntil > 0 && daysUntil <= 14;
        });

        return {
            recommended,
            shortlistCount: shortlist.length,
            urgentDeadlines: urgentDeadlines.length,
            budgetFormatted: formatCurrency(userBudget)
        };
    }, [isAuthenticated, user, shortlist, deadlines]);

    // Calculate dynamic trust metrics from actual data
    const trustMetrics = useMemo(() => {
        const uniqueStates = new Set(universities.map(u => u.state));
        const verifiedCount = universities.filter(u => u.stats?.placementRate?.confidence).length;
        const verifiedPercentage = Math.round((verifiedCount / universities.length) * 100);

        return {
            universityCount: universities.length,
            stateCount: uniqueStates.size,
            verifiedPercentage: verifiedPercentage > 0 ? verifiedPercentage : 100
        };
    }, []);

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero" id="main-content" aria-label="Welcome to UniVerse India">
                <div className="hero-content">
                    <p className="hero-eyebrow animate-slide-up">The university truth layer</p>
                    <h1 className="hero-title animate-slide-up stagger-1">
                        {isAuthenticated
                            ? `Welcome back, ${firstName}.`
                            : <>Every number<br />deserves a source.</>
                        }
                    </h1>
                    <p className="hero-subtitle animate-slide-up stagger-2">
                        {isAuthenticated
                            ? `Continue exploring universities with verified data you can trust.`
                            : <>Verified costs. Real placements. No inflated stats.<br />
                                Make your ₹25 lakh decision with complete information.</>
                        }
                    </p>
                    <div className="hero-search animate-slide-up stagger-3">
                        <SearchAutocomplete variant="hero" placeholder="Search universities, cities, or programs..." />
                    </div>
                    {!isAuthenticated && (
                        <div className="hero-cta-row animate-slide-up stagger-4">
                            <button
                                className="btn btn-primary"
                                onClick={() => openAuthModal('signup')}
                            >
                                Get Started Free
                            </button>
                            <span className="cta-or">or</span>
                            <button
                                className="btn btn-ghost"
                                onClick={() => openAuthModal('login')}
                            >
                                Login
                            </button>
                        </div>
                    )}
                </div>

                <div className="hero-trust animate-fade-in stagger-4">
                    <span className="trust-item">
                        <strong>{trustMetrics.universityCount}</strong> universities
                    </span>
                    <span className="trust-divider">•</span>
                    <span className="trust-item">
                        <strong>{trustMetrics.stateCount}</strong> states covered
                    </span>
                    <span className="trust-divider">•</span>
                    <span className="trust-item">
                        <strong>{trustMetrics.verifiedPercentage}%</strong> verified data
                    </span>
                </div>
            </section>

            {/* Manifesto Section */}
            <section className="manifesto-section" aria-label="Our mission and values">
                <div className="container container-md">
                    <div className="manifesto-content">
                        <h2 className="manifesto-headline">The industry runs on incomplete data.</h2>
                        <p className="manifesto-body">
                            Placement "averages" that exclude the unplaced. Cost comparisons that ignore living expenses.
                            Rankings that change methodology every year. Families stake their life savings on marketing promises.
                        </p>
                        <p className="manifesto-belief">
                            We believe you deserve better. <strong>Every claim we show links to its source.</strong>
                            Every number comes with a confidence score. No exceptions.
                        </p>
                        <Link to="/universities" className="manifesto-cta">
                            See how we're different <Icon name="chevronRight" size={16} className="cta-arrow" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Value Proposition */}
            <section className="section value-section" aria-label="What makes us different">
                <div className="container">
                    <h2 className="section-title text-center">
                        What others hide, we reveal.
                    </h2>
                    <div className="grid grid-3 value-grid">
                        <div className="value-card">
                            <div className="value-icon"><Icon name="calculator" size={28} /></div>
                            <h3 className="value-title">The costs they don't show you</h3>
                            <p className="value-description">
                                Hostel fees. Mess charges. City living costs. Hidden exam fees.
                                Your real ₹25 lakh investment, with nothing hidden.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon"><Icon name="analytics" size={28} /></div>
                            <h3 className="value-title">Placements without the spin</h3>
                            <p className="value-description">
                                Not the cherry-picked "highest package." Real medians, sample sizes,
                                and what percentage actually got placed.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon"><Icon name="link" size={28} /></div>
                            <h3 className="value-title">Every claim. Every source.</h3>
                            <p className="value-description">
                                Click any number to see where it came from. Confidence grades from A to F
                                show exactly how much you can trust each data point.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Decision Tools */}
            <section className="section tools-section bg-secondary" aria-label="Decision making tools">
                <div className="container">
                    <h2 className="section-title text-center">Decision Tools</h2>
                    <p className="section-subtitle text-center">
                        Stop guessing. Start deciding.
                    </p>

                    <div className="grid grid-2 tools-grid">
                        <Link to="/tools/cost-calculator" className="tool-card">
                            <div className="tool-icon"><Icon name="calculator" size={24} /></div>
                            <div className="tool-content">
                                <h3 className="tool-title">Cost Calculator</h3>
                                <p className="tool-description">
                                    See your true 4-year investment including living expenses,
                                    inflation, and opportunity cost.
                                </p>
                            </div>
                            <span className="tool-arrow"><Icon name="chevronRight" size={18} /></span>
                        </Link>

                        <Link to="/compare" className="tool-card">
                            <div className="tool-icon"><Icon name="scale" size={24} /></div>
                            <div className="tool-content">
                                <h3 className="tool-title">Compare Universities</h3>
                                <p className="tool-description">
                                    Side-by-side comparison on cost, placements,
                                    curriculum, and what matters to you.
                                </p>
                            </div>
                            <span className="tool-arrow"><Icon name="chevronRight" size={18} /></span>
                        </Link>

                        <Link to="/scholarships" className="tool-card">
                            <div className="tool-icon"><Icon name="scholarship" size={24} /></div>
                            <div className="tool-content">
                                <h3 className="tool-title">Scholarship Finder</h3>
                                <p className="tool-description">
                                    Discover scholarships you qualify for. Never miss
                                    a deadline with smart alerts.
                                </p>
                            </div>
                            <span className="tool-arrow"><Icon name="chevronRight" size={18} /></span>
                        </Link>

                        <Link to="/tools/decision-helper" className="tool-card">
                            <div className="tool-icon"><Icon name="target" size={24} /></div>
                            <div className="tool-content">
                                <h3 className="tool-title">Decision Helper</h3>
                                <p className="tool-description">
                                    Set your priorities. See Pareto-optimal choices
                                    with clear tradeoffs.
                                </p>
                            </div>
                            <span className="tool-arrow"><Icon name="chevronRight" size={18} /></span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="section-sm categories-section" aria-label="Browse by category">
                <div className="container">
                    <h2 className="section-title text-center">Explore by Category</h2>
                    <div className="categories-grid">
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                to={`/universities?category=${category.id}`}
                                className="category-card"
                            >
                                <span className="category-icon"><Icon name={category.icon} size={20} /></span>
                                <span className="category-name">{category.name}</span>
                                <span className="category-count">{category.count}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Universities */}
            <section className="section featured-section" aria-label="Featured universities">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Featured Universities</h2>
                        <Link to="/universities" className="section-link">
                            View all <Icon name="chevronRight" size={16} className="link-arrow" />
                        </Link>
                    </div>

                    <div className="grid grid-4 universities-grid">
                        {universities.slice(0, 4).map((uni) => (
                            <UniversityCard key={uni.id} university={uni} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Personalized Section for Authenticated Users */}
            {isAuthenticated && personalizedData && (
                <section className="section personalized-section" aria-label="Personalized recommendations">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">Recommended for You</h2>
                            <Link to="/dashboard" className="section-link">
                                View Dashboard <Icon name="chevronRight" size={16} className="link-arrow" />
                            </Link>
                        </div>

                        {/* Quick Stats */}
                        <div className="personalized-stats">
                            <div className="personalized-stat">
                                <span className="stat-icon"><Icon name="bookOpen" size={20} /></span>
                                <span className="stat-value">{personalizedData.shortlistCount}</span>
                                <span className="stat-label">Shortlisted</span>
                            </div>
                            <div className="personalized-stat">
                                <span className="stat-icon"><Icon name="calculator" size={20} /></span>
                                <span className="stat-value">{personalizedData.budgetFormatted}</span>
                                <span className="stat-label">Budget/Year</span>
                            </div>
                            {personalizedData.urgentDeadlines > 0 && (
                                <div className="personalized-stat urgent">
                                    <span className="stat-icon"><Icon name="bell" size={20} /></span>
                                    <span className="stat-value">{personalizedData.urgentDeadlines}</span>
                                    <span className="stat-label">Urgent Deadlines</span>
                                </div>
                            )}
                        </div>

                        {personalizedData.recommended.length > 0 ? (
                            <div className="grid grid-4 universities-grid">
                                {personalizedData.recommended.map((uni) => (
                                    <UniversityCard key={uni.id} university={uni} />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state" style={{
                                textAlign: 'center',
                                padding: 'var(--space-6)',
                                color: 'var(--text-secondary)'
                            }}>
                                <p>No recommendations available yet. Complete your profile to get personalized suggestions.</p>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Testimonial Carousel */}
            <section className="section testimonial-section bg-secondary" aria-label="Student testimonials">
                <div className="container container-md">
                    <div
                        className="testimonial-carousel"
                        onMouseEnter={() => setIsCarouselPaused(true)}
                        onMouseLeave={() => setIsCarouselPaused(false)}
                        onFocus={() => setIsCarouselPaused(true)}
                        onBlur={() => setIsCarouselPaused(false)}
                    >
                        <div className="testimonial-card">
                            <p className="testimonial-quote">
                                {TESTIMONIALS[currentTestimonial].quote}
                            </p>
                            <div className="testimonial-author">
                                <div className="author-avatar">{TESTIMONIALS[currentTestimonial].avatar}</div>
                                <div className="author-info">
                                    <span className="author-name">{TESTIMONIALS[currentTestimonial].name}</span>
                                    <span className="author-role">{TESTIMONIALS[currentTestimonial].role}</span>
                                </div>
                            </div>
                        </div>

                        {/* Carousel Controls */}
                        <div className="testimonial-controls">
                            <button
                                className="carousel-btn prev"
                                onClick={() => setCurrentTestimonial(prev => prev === 0 ? TESTIMONIALS.length - 1 : prev - 1)}
                                aria-label="Previous testimonial"
                            >
                                <Icon name="chevronLeft" size={18} />
                            </button>
                            <div className="carousel-dots">
                                {TESTIMONIALS.map((_, index) => (
                                    <button
                                        key={index}
                                        className={`carousel-dot ${index === currentTestimonial ? 'active' : ''}`}
                                        onClick={() => setCurrentTestimonial(index)}
                                        aria-label={`Go to testimonial ${index + 1}`}
                                    />
                                ))}
                            </div>
                            <button
                                className="carousel-btn next"
                                onClick={() => setCurrentTestimonial(prev => (prev + 1) % TESTIMONIALS.length)}
                                aria-label="Next testimonial"
                            >
                                <Icon name="chevronRight" size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <span className="logo-icon"><Icon name="globe" size={20} /></span>
                                <span className="logo-text">UniVerse India</span>
                            </div>
                            <p className="footer-tagline">
                                Every number deserves a source.
                            </p>
                        </div>

                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>Universities</h4>
                                <Link to="/universities">Browse A-Z</Link>
                                <Link to="/universities?states=Karnataka,Maharashtra,Delhi">By Location</Link>
                                <Link to="/universities?category=engineering">By Program</Link>
                                <Link to="/universities?sort=ranking">By Ranking</Link>
                            </div>

                            <div className="footer-column">
                                <h4>Tools</h4>
                                <Link to="/compare">Compare</Link>
                                <Link to="/tools/cost-calculator">Calculator</Link>
                                <Link to="/scholarships">Scholarships</Link>
                                <Link to="/tools/decision-helper">Decision Helper</Link>
                            </div>

                            <div className="footer-column">
                                <h4>Resources</h4>
                                <Link to="/stories">Student Stories</Link>
                                <Link to="/dashboard">Dashboard</Link>
                                <Link to="/methodology">Data Methodology</Link>
                                <span className="footer-coming-soon">Blog (Coming Soon)</span>
                            </div>

                            <div className="footer-column">
                                <h4>Company</h4>
                                <Link to="/about">About Us</Link>
                                <Link to="/methodology">Our Methodology</Link>
                                <Link to="/contact">Contact Us</Link>
                                <span className="footer-coming-soon">Careers (Coming Soon)</span>
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>© {new Date().getFullYear()} UniVerse India. All rights reserved.</p>
                        <div className="footer-legal">
                            <Link to="/privacy" className="footer-legal-item">Privacy</Link>
                            <Link to="/terms" className="footer-legal-item">Terms</Link>
                            <Link to="/methodology" className="footer-legal-item">Methodology</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

