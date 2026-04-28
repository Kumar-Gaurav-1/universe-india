import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { universities, formatCurrency } from '../data/universities';
import { Icon } from '../components/Icon';
import './DecisionHelper.css';

const FACTORS = [
    { id: 'placements', name: 'Placement Quality', description: 'Median CTC, placement rate, recruiter diversity', icon: 'career' },
    { id: 'cost', name: 'Total Cost', description: '4-year investment including living expenses', icon: 'calculator' },
    { id: 'location', name: 'Location', description: 'City opportunities, connectivity, climate', icon: 'pin' },
    { id: 'reputation', name: 'Academic Reputation', description: 'NIRF ranking, research output, brand value', icon: 'trophy' },
    { id: 'faculty', name: 'Faculty Quality', description: 'Student-faculty ratio, research focus', icon: 'userGroup' },
    { id: 'culture', name: 'Campus Culture', description: 'Student life, clubs, diversity', icon: 'sparkles' },
    { id: 'infrastructure', name: 'Infrastructure', description: 'Labs, libraries, sports facilities', icon: 'building' },
    { id: 'internships', name: 'Internship Access', description: 'Industry connections, startup exposure', icon: 'paperAirplane' }
];

// Calculate normalized scores for each factor
function getFactorScore(university, factor) {
    const allUnis = universities;

    switch (factor) {
        case 'placements':
            const maxPlacement = Math.max(...allUnis.map(u => u.stats.medianCTC.value));
            return (university.stats.medianCTC.value / maxPlacement) * 0.6 +
                (university.stats.placementRate.value / 100) * 0.4;

        case 'cost':
            const maxCost = Math.max(...allUnis.map(u => u.totalCost4Year));
            const minCost = Math.min(...allUnis.map(u => u.totalCost4Year));
            // Guard against division by zero when all costs are equal
            if (maxCost === minCost) return 0.5;
            // Invert: lower cost = higher score
            return 1 - (university.totalCost4Year - minCost) / (maxCost - minCost);

        case 'reputation':
            const maxRank = Math.max(...allUnis.map(u => u.rankings.nirf || 100));
            // Guard against division by zero
            if (maxRank <= 1) return university.rankings.nirf === 1 ? 1 : 0.5;
            // Invert: lower rank = higher score
            return 1 - ((university.rankings.nirf || 100) - 1) / (maxRank - 1);

        case 'faculty':
            const ratio = parseInt(university.stats.facultyRatio.value.split(':')[1]) || 20;
            return Math.max(0, 1 - (ratio - 6) / 20); // Lower ratio = better

        case 'location':
            const topCities = ['Mumbai', 'Bangalore', 'Delhi', 'New Delhi', 'Hyderabad', 'Pune', 'Chennai'];
            return topCities.some(c => university.city.includes(c)) ? 0.9 : 0.6;

        case 'culture':
            // Score based on clubs, festivals, and campus life indicators
            const clubCount = university.campus?.clubs?.length || 0;
            const festivalCount = university.campus?.festivals?.length || 0;
            const cultureScore = Math.min(1, (clubCount / 10) * 0.6 + (festivalCount / 3) * 0.4);
            return Math.max(0.3, cultureScore);

        case 'infrastructure':
            // Score based on facilities, hostel capacity, and gym/wifi presence
            const facilityCount = university.campus?.facilities?.length || 0;
            const hostelCap = university.campus?.hostelCapacity || 0;
            const hasGym = university.campus?.gym ? 0.1 : 0;
            const hasWifi = university.campus?.wifi ? 0.1 : 0;
            const maxHostel = Math.max(...allUnis.map(u => u.campus?.hostelCapacity || 0));
            const infraScore = (facilityCount / 12) * 0.5 + (hostelCap / maxHostel) * 0.3 + hasGym + hasWifi;
            return Math.min(1, Math.max(0.3, infraScore));

        case 'internships':
            // Score based on internship credits, industry connections, and tech hub location
            const internCredits = university.curriculum?.internshipCredits || 0;
            const maxCredits = Math.max(...allUnis.map(u => u.curriculum?.internshipCredits || 0));
            const techHubs = ['Bangalore', 'Hyderabad', 'Pune', 'Mumbai', 'Chennai', 'Gurgaon', 'Noida'];
            const isInTechHub = techHubs.some(c => university.city.includes(c)) ? 0.2 : 0;
            const recruiterBonus = (university.topRecruiters?.length || 0) >= 5 ? 0.15 : 0;
            const internScore = (internCredits / maxCredits) * 0.65 + isInTechHub + recruiterBonus;
            return Math.min(1, Math.max(0.3, internScore));

        default:
            return 0.5;
    }
}

// Check if A dominates B (A is better or equal in all factors, strictly better in at least one)
function dominates(a, b, weights) {
    let dominated = true;
    let strictlyBetter = false;

    for (const factor of Object.keys(weights)) {
        if (weights[factor] === 0) continue;
        const scoreA = getFactorScore(a, factor);
        const scoreB = getFactorScore(b, factor);

        if (scoreA < scoreB) {
            dominated = false;
            break;
        }
        if (scoreA > scoreB) {
            strictlyBetter = true;
        }
    }

    return dominated && strictlyBetter;
}

// Find Pareto optimal set
function findParetoOptimal(unis, weights) {
    return unis.filter(u =>
        !unis.some(other => other.id !== u.id && dominates(other, u, weights))
    );
}

export default function DecisionHelper() {
    const [step, setStep] = useState(1);
    const [priorities, setPriorities] = useState([]);
    const [constraints, setConstraints] = useState({
        maxCost: 5000000,
        states: []
    });

    const selectedWeights = useMemo(() => {
        const weights = {};
        FACTORS.forEach((f, i) => {
            const priorityIndex = priorities.indexOf(f.id);
            if (priorityIndex === 0) weights[f.id] = 1.0;
            else if (priorityIndex === 1) weights[f.id] = 0.7;
            else if (priorityIndex === 2) weights[f.id] = 0.4;
            else weights[f.id] = 0.1;
        });
        return weights;
    }, [priorities]);

    const filteredUniversities = useMemo(() => {
        return universities.filter(u => {
            if (u.totalCost4Year > constraints.maxCost) return false;
            if (constraints.states.length > 0 && !constraints.states.includes(u.state)) return false;
            return true;
        });
    }, [constraints]);

    const paretoOptimal = useMemo(() => {
        if (priorities.length < 3) return [];
        return findParetoOptimal(filteredUniversities, selectedWeights);
    }, [filteredUniversities, selectedWeights, priorities]);

    const rankedResults = useMemo(() => {
        if (paretoOptimal.length === 0) return [];

        return paretoOptimal.map(uni => {
            const scores = {};
            let totalScore = 0;

            FACTORS.forEach(f => {
                scores[f.id] = getFactorScore(uni, f.id);
                totalScore += scores[f.id] * (selectedWeights[f.id] || 0.1);
            });

            return { university: uni, scores, totalScore };
        }).sort((a, b) => b.totalScore - a.totalScore);
    }, [paretoOptimal, selectedWeights]);

    const togglePriority = (factorId) => {
        setPriorities(prev => {
            if (prev.includes(factorId)) {
                return prev.filter(p => p !== factorId);
            }
            if (prev.length >= 3) {
                return [...prev.slice(1), factorId];
            }
            return [...prev, factorId];
        });
    };

    const getTradeoffs = (uni1, uni2) => {
        const gains = [];
        const losses = [];

        FACTORS.forEach(f => {
            const score1 = getFactorScore(uni1, f.id);
            const score2 = getFactorScore(uni2, f.id);
            const diff = score1 - score2;

            if (Math.abs(diff) > 0.1) {
                if (diff > 0) {
                    gains.push({ factor: f.name, diff: Math.round(diff * 100) });
                } else {
                    losses.push({ factor: f.name, diff: Math.round(Math.abs(diff) * 100) });
                }
            }
        });

        return { gains, losses };
    };

    return (
        <div className="decision-helper">
            <div className="container">
                {/* Header */}
                <header className="helper-header">
                    <h1 className="text-display-2">Find Your Best-Fit Universities</h1>
                    <p className="text-body-large text-secondary-color">
                        We'll show you options where no other university beats them on everything you care about.
                    </p>
                </header>

                {/* Progress Steps */}
                <div className="progress-steps">
                    <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                        <span className="step-number">1</span>
                        <span className="step-label">Priorities</span>
                    </div>
                    <div className="progress-line"></div>
                    <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                        <span className="step-number">2</span>
                        <span className="step-label">Constraints</span>
                    </div>
                    <div className="progress-line"></div>
                    <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
                        <span className="step-number">3</span>
                        <span className="step-label">Results</span>
                    </div>
                </div>

                {/* Step 1: Priorities */}
                {step === 1 && (
                    <section className="helper-step animate-slide-up">
                        <h2 className="step-title">What matters most to you?</h2>
                        <p className="step-description">Select your top 3 priorities in order of importance</p>

                        <div className="priority-grid">
                            {FACTORS.map((factor, index) => {
                                const priorityIndex = priorities.indexOf(factor.id);
                                const isSelected = priorityIndex !== -1;

                                return (
                                    <button
                                        key={factor.id}
                                        className={`priority-card ${isSelected ? 'selected' : ''}`}
                                        onClick={() => togglePriority(factor.id)}
                                        data-priority={isSelected ? priorityIndex + 1 : null}
                                    >
                                        {isSelected && (
                                            <span className="priority-badge">{priorityIndex + 1}</span>
                                        )}
                                        <span className="priority-icon"><Icon name={factor.icon} size={24} /></span>
                                        <span className="priority-name">{factor.name}</span>
                                        <span className="priority-desc">{factor.description}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="step-actions">
                            <button
                                className="btn btn-primary btn-lg"
                                disabled={priorities.length < 3}
                                onClick={() => setStep(2)}
                            >
                                Continue with {priorities.length}/3 priorities
                            </button>
                        </div>
                    </section>
                )}

                {/* Step 2: Constraints */}
                {step === 2 && (
                    <section className="helper-step animate-slide-up">
                        <h2 className="step-title">Set your constraints</h2>
                        <p className="step-description">Filter out universities that don't meet your requirements</p>

                        <div className="constraints-form">
                            <div className="constraint-group">
                                <label className="constraint-label">Maximum 4-year budget</label>
                                <div className="budget-slider">
                                    <input
                                        type="range"
                                        min="500000"
                                        max="5000000"
                                        step="100000"
                                        value={constraints.maxCost}
                                        onChange={(e) => setConstraints(prev => ({ ...prev, maxCost: parseInt(e.target.value) }))}
                                        className="slider"
                                        aria-label="Maximum 4-year budget"
                                        aria-valuetext={formatCurrency(constraints.maxCost)}
                                    />
                                    <div className="budget-labels">
                                        <span>₹5L</span>
                                        <span className="budget-value">{formatCurrency(constraints.maxCost)}</span>
                                        <span>₹50L</span>
                                    </div>
                                </div>
                            </div>

                            <div className="constraint-group">
                                <label className="constraint-label">Preferred states (optional)</label>
                                <div className="state-pills">
                                    {['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'].map(state => (
                                        <button
                                            key={state}
                                            className={`pill ${constraints.states.includes(state) ? 'active' : ''}`}
                                            onClick={() => setConstraints(prev => ({
                                                ...prev,
                                                states: prev.states.includes(state)
                                                    ? prev.states.filter(s => s !== state)
                                                    : [...prev.states, state]
                                            }))}
                                        >
                                            {state}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="step-actions">
                            <button className="btn btn-secondary" onClick={() => setStep(1)}>
                                ← Back
                            </button>
                            <button className="btn btn-primary btn-lg" onClick={() => setStep(3)}>
                                Find my universities
                            </button>
                        </div>
                    </section>
                )}

                {/* Step 3: Results */}
                {step === 3 && (
                    <section className="helper-step animate-slide-up">
                        <div className="results-header">
                            <div>
                                <h2 className="step-title">Your Pareto-Optimal Universities</h2>
                                <p className="step-description">
                                    These {paretoOptimal.length} universities are "efficient" — no other option beats them on all your priorities.
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        const url = new URL(window.location.href);
                                        url.searchParams.set('priorities', priorities.join(','));
                                        url.searchParams.set('maxCost', constraints.maxCost);
                                        if (constraints.states.length) url.searchParams.set('states', constraints.states.join(','));
                                        navigator.clipboard.writeText(url.toString());
                                        alert('Link copied to clipboard!');
                                    }}
                                    aria-label="Share results via link"
                                >
                                    <Icon name="link" size={14} /> Share
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => window.print()}
                                    aria-label="Print or download as PDF"
                                >
                                    <Icon name="document" size={14} /> Export
                                </button>
                                <button className="btn btn-secondary" onClick={() => setStep(1)}>
                                    Adjust priorities
                                </button>
                            </div>
                        </div>

                        {/* Visualization */}
                        <div className="pareto-chart">
                            <div className="chart-header">
                                <span>{FACTORS.find(f => f.id === priorities[0])?.name} →</span>
                            </div>
                            <div className="chart-area">
                                {rankedResults.map((result, i) => {
                                    const x = result.scores[priorities[0]] * 100;
                                    const y = result.scores[priorities[1]] * 100;

                                    return (
                                        <div
                                            key={result.university.id}
                                            className="chart-point"
                                            style={{
                                                left: `${10 + x * 0.8}%`,
                                                bottom: `${10 + y * 0.8}%`
                                            }}
                                            title={result.university.shortName}
                                        >
                                            <span className="point-marker"><Icon name="star" size={16} /></span>
                                            <span className="point-label">{result.university.shortName}</span>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="chart-y-label">
                                ↑ {FACTORS.find(f => f.id === priorities[1])?.name}
                            </div>
                        </div>

                        {/* Results List */}
                        <div className="results-list">
                            {rankedResults.map((result, index) => (
                                <div key={result.university.id} className="result-card">
                                    <div className="result-rank">
                                        <span className="rank-star"><Icon name="star" size={16} /></span>
                                        <span className="rank-label">Pareto Optimal</span>
                                    </div>

                                    <div className="result-main">
                                        <div className="result-info">
                                            <h3 className="result-name">{result.university.shortName}</h3>
                                            <p className="result-location">{result.university.city}, {result.university.state}</p>

                                            <div className="result-scores">
                                                {priorities.slice(0, 3).map(p => {
                                                    const factor = FACTORS.find(f => f.id === p);
                                                    const score = Math.round(result.scores[p] * 100);
                                                    return (
                                                        <div key={p} className="score-bar">
                                                            <span className="score-label">{factor?.name}</span>
                                                            <div className="score-track">
                                                                <div
                                                                    className="score-fill"
                                                                    style={{ width: `${score}%` }}
                                                                ></div>
                                                            </div>
                                                            <span className="score-value">{score}</span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div className="result-stats">
                                            <div className="result-stat">
                                                <span className="stat-value">{formatCurrency(result.university.totalCost4Year)}</span>
                                                <span className="stat-label">4-year cost</span>
                                            </div>
                                            <div className="result-stat">
                                                <span className="stat-value">{formatCurrency(result.university.stats.medianCTC.value)}</span>
                                                <span className="stat-label">Median CTC</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tradeoff Analysis */}
                                    {index < rankedResults.length - 1 && (
                                        <div className="tradeoff-note">
                                            <Icon name="lightBulb" size={14} /> <strong>vs {rankedResults[index + 1].university.shortName}:</strong> Better in{' '}
                                            {getTradeoffs(result.university, rankedResults[index + 1].university).gains
                                                .slice(0, 2)
                                                .map(g => g.factor.toLowerCase())
                                                .join(', ') || 'similar metrics'}
                                        </div>
                                    )}

                                    <div className="result-actions">
                                        <Link to={`/university/${result.university.id}`} className="btn btn-primary btn-sm">
                                            View Profile
                                        </Link>
                                        <button
                                            className="btn btn-secondary btn-sm"
                                            onClick={() => window.location.href = `/compare?unis=${result.university.id}`}
                                        >
                                            + Compare
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {paretoOptimal.length === 0 && (
                            <div className="no-results">
                                <div className="no-results-icon"><Icon name="target" size={48} /></div>
                                <h3>No universities match your criteria</h3>
                                <p>Try adjusting your budget or removing state constraints</p>
                                <button className="btn btn-primary" onClick={() => setStep(2)}>
                                    Adjust constraints
                                </button>
                            </div>
                        )}
                    </section>
                )}
            </div>
        </div>
    );
}
