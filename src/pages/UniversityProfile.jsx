import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { universities, formatCurrency } from '../data/universities';
import { useUserShortlist } from '../hooks/useUserShortlist';
import ConfidenceBadge from '../components/ConfidenceBadge';
import { Icon } from '../components/Icon';
import './UniversityProfile.css';

const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'costs', label: 'Costs' },
    { id: 'placements', label: 'Placements' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'campus', label: 'Campus Life' }
];

// Mock admission data
const ADMISSION_DATA = {
    cutoffs: {
        jeeAdvanced: { general: 1500, ews: 2000, obc: 2500, sc: 5000, st: 7000 },
        jeeMain: { general: 95.5, ews: 94.0, obc: 92.0, sc: 85.0, st: 78.0 }
    },
    dates: {
        applicationStart: '2026-04-15',
        applicationEnd: '2026-05-30',
        resultDate: '2026-06-15'
    },
    requirements: [
        '10+2 with Physics, Chemistry, and Mathematics',
        'Minimum 75% aggregate (or top 20 percentile)',
        'Valid JEE Advanced / JEE Main score'
    ]
};

// Mock curriculum data
const CURRICULUM_DATA = {
    semesters: 8,
    credits: 180,
    coreSubjects: [
        'Data Structures & Algorithms', 'Computer Networks', 'Operating Systems',
        'Database Management', 'Software Engineering', 'Machine Learning'
    ],
    electives: [
        'Cloud Computing', 'Blockchain', 'Computer Vision', 'NLP', 'Cybersecurity', 'IoT'
    ],
    projects: 3,
    internshipCredits: 12
};

// Mock campus data
const CAMPUS_DATA = {
    facilities: [
        { name: 'Library', icon: 'library', desc: '24/7 access, 500K+ books' },
        { name: 'Labs', icon: 'lab', desc: 'State-of-art research labs' },
        { name: 'Sports', icon: 'sports', desc: 'Olympic-size pool, stadium' },
        { name: 'Hostel', icon: 'hostel', desc: 'AC rooms, WiFi, mess' },
        { name: 'Gym', icon: 'gym', desc: 'Modern fitness center' },
        { name: 'Medical', icon: 'medical', desc: 'On-campus health center' }
    ],
    clubs: ['Coding Club', 'Robotics Club', 'Drama Society', 'Music Club', 'Entrepreneurship Cell', 'Photography Club'],
    festivals: ['Techfest', 'Cultural Fest', 'Sports Meet'],
    safety: { rating: 4.5, guards: '24/7', cctv: true, women: 'Dedicated hostel with curfew' }
};

export default function UniversityProfile() {
    const { id } = useParams();
    const university = universities.find(u => u.id === id);
    const [activeTab, setActiveTab] = useState('overview');
    const { isShortlisted, toggleShortlist } = useUserShortlist();

    if (!university) {
        return (
            <div className="not-found">
                <h1>University not found</h1>
                <Link to="/universities" className="btn btn-primary">
                    Browse Universities
                </Link>
            </div>
        );
    }

    const {
        name, shortName, city, state, established, type, image,
        rankings, accreditation, programs, totalPrograms, stats,
        totalCost4Year, highlights, topRecruiters, about
    } = university;

    const handleToggleShortlist = () => {
        toggleShortlist(id);
    };

    const saved = isShortlisted(id);

    return (
        <div className="university-profile">
            {/* Breadcrumb */}
            <div className="profile-nav">
                <div className="container">
                    <Link to="/universities" className="back-link">
                        ← Back to universities
                    </Link>
                </div>
            </div>

            {/* Hero */}
            <section className="profile-hero">
                <div className="hero-image-wrapper">
                    <img src={image} alt={shortName} className="hero-image" />
                    <div className="hero-overlay"></div>
                </div>
                <div className="container hero-content">
                    <div className="hero-main">
                        <h1 className="profile-title">{name}</h1>
                        <p className="profile-meta">
                            {city}, {state} • Estd. {established} • {type}
                        </p>
                        <div className="profile-badges">
                            {rankings.nirf && (
                                <span className="profile-badge badge-rank">
                                    NIRF #{rankings.nirf}
                                </span>
                            )}
                            {accreditation.map((acc) => (
                                <span key={acc} className="profile-badge">{acc}</span>
                            ))}
                        </div>
                    </div>
                    <div className="hero-actions">
                        <Link to={`/compare?unis=${id}`} className="btn btn-primary">+ Compare</Link>
                        <button
                            className={`btn ${saved ? 'btn-shortlisted' : 'btn-secondary'}`}
                            onClick={handleToggleShortlist}
                        >
                            {saved ? '♥ Saved' : '♡ Save'}
                        </button>
                        {university.officialWebsite && (
                            <a
                                href={university.officialWebsite}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <Icon name="globe" size={16} /> Official Website
                            </a>
                        )}
                        {university.virtualTour && (
                            <a
                                href={university.virtualTour}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <Icon name="video" size={16} /> Virtual Tour
                            </a>
                        )}
                    </div>
                </div>
            </section>

            {/* Tab Navigation */}
            <nav className="profile-tabs">
                <div className="container">
                    <div className="tabs-wrapper">
                        {TABS.map(tab => (
                            <button
                                key={tab.id}
                                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Content */}
            <div className="profile-content">
                <div className="container">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="tab-content animate-fade-in">
                            {/* Quick Stats */}
                            <section className="profile-section">
                                <h2 className="section-heading">Quick Insights</h2>
                                <div className="quick-stats">
                                    <div className="quick-stat">
                                        <div className="stat-header">
                                            <span className="stat-value">{formatCurrency(stats.annualCost.value)}</span>
                                            <ConfidenceBadge grade={stats.annualCost.confidence} size="sm" />
                                        </div>
                                        <span className="stat-label">per year</span>
                                    </div>
                                    <div className="quick-stat">
                                        <div className="stat-header">
                                            <span className="stat-value">{stats.placementRate.value}%</span>
                                            <ConfidenceBadge grade={stats.placementRate.confidence} size="sm" />
                                        </div>
                                        <span className="stat-label">placement rate</span>
                                    </div>
                                    <div className="quick-stat">
                                        <div className="stat-header">
                                            <span className="stat-value">{formatCurrency(stats.medianCTC.value)}</span>
                                            <ConfidenceBadge grade={stats.medianCTC.confidence} size="sm" />
                                        </div>
                                        <span className="stat-label">median CTC</span>
                                    </div>
                                    <div className="quick-stat">
                                        <div className="stat-header">
                                            <span className="stat-value">{stats.facultyRatio.value}</span>
                                            <ConfidenceBadge grade={stats.facultyRatio.confidence} size="sm" />
                                        </div>
                                        <span className="stat-label">faculty ratio</span>
                                    </div>
                                </div>
                            </section>

                            {/* About */}
                            <section className="profile-section">
                                <h2 className="section-heading">About</h2>
                                <p className="about-text">{about}</p>
                                <div className="highlights">
                                    {highlights.map((highlight, i) => (
                                        <span key={i} className="highlight-tag"><Icon name="check" size={14} /> {highlight}</span>
                                    ))}
                                </div>
                            </section>

                            {/* Programs Preview */}
                            <section className="profile-section">
                                <h2 className="section-heading">Programs Offered</h2>
                                <p className="programs-summary">
                                    {programs.join(' • ')} — {totalPrograms} total programs
                                </p>
                                <button className="btn btn-secondary mt-4" onClick={() => setActiveTab('curriculum')}>
                                    View curriculum →
                                </button>
                            </section>
                        </div>
                    )}

                    {/* Costs Tab */}
                    {activeTab === 'costs' && (
                        <div className="tab-content animate-fade-in">
                            <section className="profile-section cost-section">
                                <div className="section-header-row">
                                    <h2 className="section-heading">True Total Cost</h2>
                                    <ConfidenceBadge grade={stats.annualCost.confidence} />
                                </div>
                                <div className="cost-card">
                                    <div className="cost-main">
                                        <div className="cost-total">
                                            <span className="cost-value">{formatCurrency(totalCost4Year)}</span>
                                            <span className="cost-period">4-year total (2026-2030)</span>
                                        </div>
                                        <div className="cost-breakdown">
                                            <div className="cost-item">
                                                <div className="cost-item-header">
                                                    <span>Tuition</span>
                                                    <span>{formatCurrency(stats.annualCost.breakdown.tuition * 4)}</span>
                                                </div>
                                                <div className="cost-bar">
                                                    <div
                                                        className="cost-bar-fill"
                                                        style={{ width: `${(stats.annualCost.breakdown.tuition * 4 / totalCost4Year) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                            <div className="cost-item">
                                                <div className="cost-item-header">
                                                    <span>Hostel</span>
                                                    <span>{formatCurrency(stats.annualCost.breakdown.hostel * 4)}</span>
                                                </div>
                                                <div className="cost-bar">
                                                    <div
                                                        className="cost-bar-fill"
                                                        style={{ width: `${(stats.annualCost.breakdown.hostel * 4 / totalCost4Year) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                            <div className="cost-item">
                                                <div className="cost-item-header">
                                                    <span>Mess & Food</span>
                                                    <span>{formatCurrency(stats.annualCost.breakdown.mess * 4)}</span>
                                                </div>
                                                <div className="cost-bar">
                                                    <div
                                                        className="cost-bar-fill"
                                                        style={{ width: `${(stats.annualCost.breakdown.mess * 4 / totalCost4Year) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                            <div className="cost-item">
                                                <div className="cost-item-header">
                                                    <span>Other</span>
                                                    <span>{formatCurrency(stats.annualCost.breakdown.other * 4)}</span>
                                                </div>
                                                <div className="cost-bar">
                                                    <div
                                                        className="cost-bar-fill"
                                                        style={{ width: `${(stats.annualCost.breakdown.other * 4 / totalCost4Year) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="cost-footnote">
                                        <Icon name="document" size={14} /> Based on 2025-26 prospectus + student-reported living costs
                                    </p>
                                </div>

                                <div className="cost-cta">
                                    <Link to="/tools/cost-calculator" className="btn btn-primary">
                                        <Icon name="calculator" size={16} /> Plan with Cost Calculator
                                    </Link>
                                    <Link to="/scholarships" className="btn btn-secondary">
                                        <Icon name="scholarship" size={16} /> Find Scholarships
                                    </Link>
                                </div>
                            </section>
                        </div>
                    )}

                    {/* Placements Tab */}
                    {activeTab === 'placements' && (
                        <div className="tab-content animate-fade-in">
                            <section className="profile-section placement-section">
                                <div className="section-header-row">
                                    <h2 className="section-heading">Placement Confidence</h2>
                                    <ConfidenceBadge grade={stats.placementRate.confidence} />
                                </div>
                                <div className="placement-card">
                                    <div className="placement-stats">
                                        <div className="placement-stat">
                                            <span className="placement-value">{stats.placementRate.placed}</span>
                                            <span className="placement-label">students placed</span>
                                            <span className="placement-sub">of {stats.placementRate.sampleSize} eligible</span>
                                        </div>
                                        <div className="placement-stat">
                                            <span className="placement-value">{stats.placementRate.value}%</span>
                                            <span className="placement-label">placement rate</span>
                                        </div>
                                        <div className="placement-stat">
                                            <span className="placement-value">{formatCurrency(stats.medianCTC.value)}</span>
                                            <span className="placement-label">median CTC</span>
                                        </div>
                                        <div className="placement-stat">
                                            <span className="placement-value">{formatCurrency(stats.medianCTC.max)}</span>
                                            <span className="placement-label">highest CTC</span>
                                        </div>
                                    </div>

                                    <div className="package-distribution">
                                        <h4>Package Distribution</h4>
                                        <div className="distribution-chart">
                                            <div className="distribution-bar">
                                                <div className="distribution-range" style={{ left: '10%', width: '60%' }}></div>
                                                <div className="distribution-median" style={{ left: '40%' }}></div>
                                            </div>
                                            <div className="distribution-labels">
                                                <span>{formatCurrency(stats.medianCTC.min)}</span>
                                                <span>{formatCurrency(stats.medianCTC.value)}</span>
                                                <span>{formatCurrency(stats.medianCTC.max)}</span>
                                            </div>
                                        </div>
                                        <p className="distribution-legend">
                                            <span className="legend-range">■ 25th-75th percentile</span>
                                            <span className="legend-median">| Median</span>
                                        </p>
                                    </div>

                                    <div className="top-recruiters">
                                        <h4>Top Recruiters</h4>
                                        <div className="recruiter-list">
                                            {topRecruiters.map((company) => (
                                                <span key={company} className="recruiter-tag">{company}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="placement-cta">
                                    <Link to="/stories" className="btn btn-secondary">
                                        <Icon name="stories" size={16} /> Read Student Stories from {shortName}
                                    </Link>
                                </div>
                            </section>
                        </div>
                    )}

                    {/* Admissions Tab */}
                    {activeTab === 'admissions' && (
                        <div className="tab-content animate-fade-in">
                            <section className="profile-section">
                                <h2 className="section-heading">Admission Requirements</h2>
                                <div className="requirements-list">
                                    {ADMISSION_DATA.requirements.map((req, i) => (
                                        <div key={i} className="requirement-item">
                                            <span className="requirement-icon"><Icon name="check" size={14} color="#30D158" /></span>
                                            <span>{req}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Show university-specific cutoffs if available */}
                            {university.admissions?.cutoffs ? (
                                <section className="profile-section">
                                    <div className="section-header-row">
                                        <h2 className="section-heading">
                                            Branch-wise Cutoffs ({university.admissions.cutoffs.year})
                                        </h2>
                                        <ConfidenceBadge grade={university.admissions.cutoffs.confidence} />
                                    </div>
                                    <p className="cutoff-exam-note">
                                        Based on {university.admissions.exam} ranks
                                    </p>
                                    <div className="cutoff-branches">
                                        {Object.entries(university.admissions.cutoffs.branches).map(([branch, ranks]) => (
                                            <div key={branch} className="branch-cutoff-card">
                                                <h4 className="branch-name">{branch}</h4>
                                                <div className="branch-ranks">
                                                    <div className="rank-row">
                                                        <span className="category-label">General</span>
                                                        <span className="rank-range">
                                                            {ranks.general.opening} - {ranks.general.closing}
                                                        </span>
                                                    </div>
                                                    <div className="rank-row">
                                                        <span className="category-label">OBC-NCL</span>
                                                        <span className="rank-range">
                                                            {ranks.obc.opening} - {ranks.obc.closing}
                                                        </span>
                                                    </div>
                                                    <div className="rank-row">
                                                        <span className="category-label">SC</span>
                                                        <span className="rank-range">
                                                            {ranks.sc.opening} - {ranks.sc.closing}
                                                        </span>
                                                    </div>
                                                    <div className="rank-row">
                                                        <span className="category-label">ST</span>
                                                        <span className="rank-range">
                                                            {ranks.st.opening} - {ranks.st.closing}
                                                        </span>
                                                    </div>
                                                    {ranks.ews && (
                                                        <div className="rank-row">
                                                            <span className="category-label">EWS</span>
                                                            <span className="rank-range">
                                                                {ranks.ews.opening} - {ranks.ews.closing}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            ) : (
                                <section className="profile-section">
                                    <h2 className="section-heading">Cut-off Ranks (Previous Year)</h2>
                                    <div className="cutoff-table">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Category</th>
                                                    <th>JEE Advanced (Opening Rank)</th>
                                                    <th>JEE Main (Percentile)</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>General</td>
                                                    <td>~{ADMISSION_DATA.cutoffs.jeeAdvanced.general}</td>
                                                    <td>{ADMISSION_DATA.cutoffs.jeeMain.general}%</td>
                                                </tr>
                                                <tr>
                                                    <td>OBC-NCL</td>
                                                    <td>~{ADMISSION_DATA.cutoffs.jeeAdvanced.obc}</td>
                                                    <td>{ADMISSION_DATA.cutoffs.jeeMain.obc}%</td>
                                                </tr>
                                                <tr>
                                                    <td>SC</td>
                                                    <td>~{ADMISSION_DATA.cutoffs.jeeAdvanced.sc}</td>
                                                    <td>{ADMISSION_DATA.cutoffs.jeeMain.sc}%</td>
                                                </tr>
                                                <tr>
                                                    <td>ST</td>
                                                    <td>~{ADMISSION_DATA.cutoffs.jeeAdvanced.st}</td>
                                                    <td>{ADMISSION_DATA.cutoffs.jeeMain.st}%</td>
                                                </tr>
                                                <tr>
                                                    <td>EWS</td>
                                                    <td>~{ADMISSION_DATA.cutoffs.jeeAdvanced.ews}</td>
                                                    <td>{ADMISSION_DATA.cutoffs.jeeMain.ews}%</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </section>
                            )}

                            <section className="profile-section">
                                <h2 className="section-heading">Important Dates</h2>
                                <div className="dates-timeline">
                                    {university.admissions?.importantDates ? (
                                        university.admissions.importantDates.map((item, i) => (
                                            <div key={i} className="date-item">
                                                <span className="date-icon">
                                                    {item.status === 'upcoming' ? <Icon name="calendar" size={18} /> : <Icon name="checkCircle" size={18} color="#30D158" />}
                                                </span>
                                                <div className="date-info">
                                                    <span className="date-label">{item.event}</span>
                                                    <span className="date-value">{item.date}</span>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <>
                                            <div className="date-item">
                                                <span className="date-icon"><Icon name="calendar" size={18} /></span>
                                                <div className="date-info">
                                                    <span className="date-label">Application Opens</span>
                                                    <span className="date-value">{ADMISSION_DATA.dates.applicationStart}</span>
                                                </div>
                                            </div>
                                            <div className="date-item">
                                                <span className="date-icon"><Icon name="clock" size={18} /></span>
                                                <div className="date-info">
                                                    <span className="date-label">Application Deadline</span>
                                                    <span className="date-value">{ADMISSION_DATA.dates.applicationEnd}</span>
                                                </div>
                                            </div>
                                            <div className="date-item">
                                                <span className="date-icon"><Icon name="megaphone" size={18} /></span>
                                                <div className="date-info">
                                                    <span className="date-label">Results</span>
                                                    <span className="date-value">{ADMISSION_DATA.dates.resultDate}</span>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </section>
                        </div>
                    )}

                    {/* Curriculum Tab */}
                    {activeTab === 'curriculum' && (
                        <div className="tab-content animate-fade-in">
                            <section className="profile-section">
                                <h2 className="section-heading">Program Structure</h2>
                                {university.curriculum && (
                                    <p className="data-source-note" style={{ fontSize: '0.85rem', color: '#30D158', marginBottom: '1rem' }}><Icon name="checkCircle" size={14} /> University-specific curriculum data</p>
                                )}
                                <div className="curriculum-stats">
                                    <div className="curriculum-stat">
                                        <span className="curr-value">{(university.curriculum || CURRICULUM_DATA).semesters}</span>
                                        <span className="curr-label">Semesters</span>
                                    </div>
                                    <div className="curriculum-stat">
                                        <span className="curr-value">{(university.curriculum || CURRICULUM_DATA).credits}</span>
                                        <span className="curr-label">Total Credits</span>
                                    </div>
                                    <div className="curriculum-stat">
                                        <span className="curr-value">{(university.curriculum || CURRICULUM_DATA).projects}</span>
                                        <span className="curr-label">Major Projects</span>
                                    </div>
                                    <div className="curriculum-stat">
                                        <span className="curr-value">{(university.curriculum || CURRICULUM_DATA).internshipCredits}</span>
                                        <span className="curr-label">Internship Credits</span>
                                    </div>
                                </div>
                            </section>

                            <section className="profile-section">
                                <h2 className="section-heading">Core Subjects</h2>
                                <div className="subject-grid">
                                    {(university.curriculum || CURRICULUM_DATA).coreSubjects.map((subject, i) => (
                                        <div key={i} className="subject-card core">
                                            <span className="subject-icon"><Icon name="book" size={16} color="#0066FF" /></span>
                                            <span>{subject}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className="profile-section">
                                <h2 className="section-heading">Popular Electives</h2>
                                <div className="subject-grid">
                                    {(university.curriculum || CURRICULUM_DATA).electives.map((subject, i) => (
                                        <div key={i} className="subject-card elective">
                                            <span className="subject-icon"><Icon name="bookOpen" size={16} color="#30D158" /></span>
                                            <span>{subject}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    )}

                    {/* Campus Life Tab */}
                    {activeTab === 'campus' && (
                        <div className="tab-content animate-fade-in">
                            <section className="profile-section">
                                <h2 className="section-heading">Facilities</h2>
                                {university.campus && (
                                    <p className="data-source-note" style={{ fontSize: '0.85rem', color: '#30D158', marginBottom: '1rem' }}><Icon name="checkCircle" size={14} /> University-specific campus data</p>
                                )}
                                <div className="facilities-grid">
                                    {(university.campus?.facilities || CAMPUS_DATA.facilities.map(f => f.name)).map((facility, i) => {
                                        // Smart icon mapping for facility names
                                        const getIconName = (name) => {
                                            const lower = name.toLowerCase();
                                            if (lower.includes('library')) return 'library';
                                            if (lower.includes('lab')) return 'lab';
                                            if (lower.includes('sport') || lower.includes('stadium') || lower.includes('pool')) return 'sports';
                                            if (lower.includes('hostel')) return 'hostel';
                                            if (lower.includes('gym') || lower.includes('fitness')) return 'gym';
                                            if (lower.includes('medical') || lower.includes('health')) return 'medical';
                                            if (lower.includes('canteen') || lower.includes('mess') || lower.includes('food')) return 'food';
                                            if (lower.includes('wifi') || lower.includes('it ')) return 'wifi';
                                            if (lower.includes('career')) return 'career';
                                            if (lower.includes('innovation') || lower.includes('incubat')) return 'innovation';
                                            if (lower.includes('activity') || lower.includes('student')) return 'userGroup';
                                            return 'building';
                                        };
                                        const name = typeof facility === 'object' ? facility.name : facility;
                                        const desc = typeof facility === 'object' ? facility.desc : '';
                                        const iconName = typeof facility === 'object' ? facility.icon : getIconName(name);
                                        return (
                                            <div key={i} className="facility-card">
                                                <span className="facility-icon"><Icon name={iconName} size={20} /></span>
                                                <span className="facility-name">{name}</span>
                                                {desc && <span className="facility-desc">{desc}</span>}
                                            </div>
                                        );
                                    })}
                                    {/* Add additional facilities from campus object properties */}
                                    {university.campus?.gym && (
                                        <div className="facility-card">
                                            <span className="facility-icon"><Icon name="gym" size={20} /></span>
                                            <span className="facility-name">Gymnasium</span>
                                        </div>
                                    )}
                                    {university.campus?.wifi && (
                                        <div className="facility-card">
                                            <span className="facility-icon"><Icon name="wifi" size={20} /></span>
                                            <span className="facility-name">Campus WiFi</span>
                                        </div>
                                    )}
                                    {university.campus?.canteens && (
                                        <div className="facility-card">
                                            <span className="facility-icon"><Icon name="food" size={20} /></span>
                                            <span className="facility-name">{university.campus.canteens} Canteens</span>
                                        </div>
                                    )}
                                    {university.campus?.hostelCapacity && (
                                        <div className="facility-card">
                                            <span className="facility-icon"><Icon name="hostel" size={20} /></span>
                                            <span className="facility-name">Hostel ({university.campus.hostelCapacity.toLocaleString()} capacity)</span>
                                        </div>
                                    )}
                                </div>
                            </section>

                            <section className="profile-section">
                                <h2 className="section-heading">Clubs & Societies</h2>
                                {university.campus && (
                                    <p className="data-source-note" style={{ fontSize: '0.85rem', color: '#30D158', marginBottom: '1rem' }}><Icon name="checkCircle" size={14} /> University-specific campus data</p>
                                )}
                                <div className="clubs-list">
                                    {(university.campus?.clubs || CAMPUS_DATA.clubs).map((club, i) => (
                                        <span key={i} className="club-tag">{club}</span>
                                    ))}
                                </div>
                            </section>

                            <section className="profile-section">
                                <h2 className="section-heading">Annual Festivals</h2>
                                <div className="festivals-list">
                                    {(university.campus?.festivals || CAMPUS_DATA.festivals).map((fest, i) => (
                                        <span key={i} className="festival-tag"><Icon name="sparkles" size={14} /> {fest}</span>
                                    ))}
                                </div>
                            </section>

                            <section className="profile-section">
                                <h2 className="section-heading">Safety & Security</h2>
                                <div className="safety-info">
                                    <div className="safety-rating">
                                        <span className="safety-label">Safety Rating</span>
                                        <span className="safety-stars">
                                            {Array.from({ length: Math.floor(CAMPUS_DATA.safety.rating) }).map((_, i) => (
                                                <Icon key={i} name="star" size={14} className="star-filled" />
                                            ))}
                                            {' '}{CAMPUS_DATA.safety.rating}/5
                                        </span>
                                    </div>
                                    <div className="safety-features">
                                        <span className="safety-feature"><Icon name="shield" size={16} /> {CAMPUS_DATA.safety.guards} Security</span>
                                        <span className="safety-feature"><Icon name="camera" size={16} /> CCTV Coverage</span>
                                        <span className="safety-feature"><Icon name="userGroup" size={16} /> {CAMPUS_DATA.safety.women}</span>
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
