import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { universities, formatCurrency } from '../data/universities';
import { useUserShortlist } from '../hooks/useUserShortlist';
import ConfidenceBadge from '../components/ConfidenceBadge';
import RadarChart from '../components/RadarChart';
import { Icon } from '../components/Icon';
import './Compare.css';

const COMPARISON_FIELDS = [
    {
        key: 'basics', label: 'Basics', fields: [
            { key: 'type', label: 'Type', getValue: u => u.type },
            { key: 'established', label: 'Established', getValue: u => u.established },
            { key: 'location', label: 'Location', getValue: u => `${u.city}, ${u.state}` },
            { key: 'nirf', label: 'NIRF Rank', getValue: u => u.rankings.nirf ? `#${u.rankings.nirf}` : 'N/A' },
        ]
    },
    {
        key: 'admissions', label: 'Admissions', fields: [
            { key: 'exam', label: 'Admission Exam', getValue: u => u.admissions?.exam || 'JEE Main' },
            {
                key: 'cs-cutoff',
                label: 'CS Cutoff (Gen)',
                getValue: u => {
                    const cs = u.admissions?.cutoffs?.branches?.['Computer Science'];
                    if (cs?.general?.closing) return `≤${cs.general.closing}`;
                    return 'N/A';
                },
                highlight: true
            },
            {
                key: 'exam-date',
                label: 'Key Date',
                getValue: u => u.admissions?.importantDates?.[0]?.event || 'JEE Main 2026'
            },
        ]
    },
    {
        key: 'cost', label: 'Cost', fields: [
            { key: 'annual', label: 'Annual Cost', getValue: u => formatCurrency(u.stats.annualCost.value), getConfidence: u => u.stats.annualCost.confidence },
            { key: 'total', label: '4-Year Total', getValue: u => formatCurrency(u.totalCost4Year) },
            { key: 'tuition', label: 'Tuition/Year', getValue: u => formatCurrency(u.stats.annualCost.breakdown.tuition) },
            { key: 'living', label: 'Living/Year', getValue: u => formatCurrency(u.stats.annualCost.breakdown.hostel + u.stats.annualCost.breakdown.mess) },
        ]
    },
    {
        key: 'placements', label: 'Placements', fields: [
            { key: 'rate', label: 'Placement Rate', getValue: u => `${u.stats.placementRate.value}%`, getConfidence: u => u.stats.placementRate.confidence, highlight: true },
            { key: 'median', label: 'Median CTC', getValue: u => formatCurrency(u.stats.medianCTC.value), getConfidence: u => u.stats.medianCTC.confidence, highlight: true },
            { key: 'highest', label: 'Highest CTC', getValue: u => formatCurrency(u.stats.medianCTC.max) },
            { key: 'sample', label: 'Sample Size', getValue: u => `${u.stats.placementRate.placed}/${u.stats.placementRate.sampleSize}` },
        ]
    },
    {
        key: 'academics', label: 'Academics', fields: [
            { key: 'programs', label: 'Total Programs', getValue: u => u.totalPrograms },
            { key: 'ratio', label: 'Faculty Ratio', getValue: u => u.stats.facultyRatio.value, getConfidence: u => u.stats.facultyRatio.confidence },
            { key: 'accreditation', label: 'Accreditation', getValue: u => u.accreditation.join(', ') },
        ]
    },
    {
        key: 'curriculum', label: 'Curriculum', fields: [
            { key: 'semesters', label: 'Semesters', getValue: u => u.curriculum?.semesters || 8 },
            { key: 'credits', label: 'Total Credits', getValue: u => u.curriculum?.credits || 'N/A' },
            { key: 'projects', label: 'Projects Required', getValue: u => u.curriculum?.projects || 'N/A' },
            { key: 'internship-credits', label: 'Internship Credits', getValue: u => u.curriculum?.internshipCredits || 'N/A', highlight: true },
            { key: 'minor', label: 'Minor Available', getValue: u => u.curriculum?.minorAvailable ? '✓ Yes' : '✕ No' },
        ]
    },
    {
        key: 'campus', label: 'Campus Life', fields: [
            { key: 'hostel', label: 'Hostel Capacity', getValue: u => u.campus?.hostelCapacity?.toLocaleString() || 'N/A' },
            { key: 'clubs', label: 'Student Clubs', getValue: u => u.campus?.clubs?.length || 'N/A', highlight: true },
            { key: 'canteens', label: 'Canteens', getValue: u => u.campus?.canteens || 'N/A' },
            { key: 'gym', label: 'Gym', getValue: u => u.campus?.gym ? '✓ Yes' : '✕ No' },
            { key: 'wifi', label: 'Campus WiFi', getValue: u => u.campus?.wifi ? '✓ Yes' : '✕ No' },
        ]
    },
];

function getBestValue(unis, field) {
    if (!field.highlight) return null;

    // Filter out undefined universities
    const validUnis = unis.filter(Boolean);
    if (validUnis.length === 0) return null;

    const values = validUnis.map(u => {
        const val = field.getValue(u);
        // Safely convert to string before replace
        const num = parseFloat(String(val || '').replace(/[₹%,LK]/g, ''));
        return { id: u.id, value: isNaN(num) ? -Infinity : num };
    });

    // Higher is better for these fields
    const best = values.reduce((max, curr) => curr.value > max.value ? curr : max, values[0]);
    return best?.id || null;
}

export default function Compare() {
    const [searchParams] = useSearchParams();
    const { shortlist } = useUserShortlist();

    // Get universities from URL params or shortlist or default
    const initialUnis = useMemo(() => {
        const unisParam = searchParams.get('unis');
        if (unisParam) {
            const ids = unisParam.split(',').filter(Boolean);
            const found = ids
                .map(id => universities.find(u => u.id === id))
                .filter(Boolean)
                .slice(0, 4);
            if (found.length > 0) return found;
        }

        // If shortlist has universities, use first 2
        if (shortlist.length >= 2) {
            return shortlist
                .slice(0, 2)
                .map(item => universities.find(u => u.id === item.id))
                .filter(Boolean);
        }

        // Default to first 2 universities
        return [universities[0], universities[1]];
    }, [searchParams, shortlist]);

    const [selectedUnis, setSelectedUnis] = useState(initialUnis);
    const [showSelector, setShowSelector] = useState(false);
    const [selectorIndex, setSelectorIndex] = useState(null);

    // Update when URL params change
    useEffect(() => {
        setSelectedUnis(initialUnis);
    }, [initialUnis]);

    const addUniversity = (uni, index) => {
        if (index !== null) {
            // Replace at index
            setSelectedUnis(prev => {
                const newUnis = [...prev];
                newUnis[index] = uni;
                return newUnis;
            });
        } else {
            // Add new
            setSelectedUnis(prev => [...prev.slice(0, 3), uni]);
        }
        setShowSelector(false);
        setSelectorIndex(null);
    };

    const removeUniversity = (index) => {
        setSelectedUnis(prev => prev.filter((_, i) => i !== index));
    };

    const openSelector = (index = null) => {
        setSelectorIndex(index);
        setShowSelector(true);
    };

    const addAllShortlisted = () => {
        if (shortlist.length === 0) return;
        const shortlistedUnis = shortlist
            .slice(0, 4)
            .map(item => universities.find(u => u.id === item.id))
            .filter(Boolean);
        if (shortlistedUnis.length > 0) {
            setSelectedUnis(shortlistedUnis);
        }
    };

    return (
        <div className="compare-page">
            <div className="container">
                <header className="compare-header">
                    <h1 className="text-display-2">Compare Universities</h1>
                    <p className="text-body-large text-secondary-color">
                        Side-by-side comparison on what matters to you
                    </p>
                </header>

                {/* Radar Chart Visual Comparison */}
                {selectedUnis.length >= 2 && (
                    <section className="radar-section">
                        <h2 className="section-title">Visual Comparison</h2>
                        <RadarChart
                            universities={selectedUnis}
                            metrics={[
                                {
                                    key: 'placement',
                                    label: 'Placement %',
                                    getValue: u => u.stats.placementRate.value,
                                    normalize: v => v // Already 0-100
                                },
                                {
                                    key: 'salary',
                                    label: 'Median CTC',
                                    getValue: u => u.stats.medianCTC.value,
                                    normalize: v => Math.min(100, (v / 5000000) * 100) // 50L max
                                },
                                {
                                    key: 'ranking',
                                    label: 'NIRF Rank',
                                    getValue: u => u.rankings.nirf || 100,
                                    normalize: v => Math.max(0, 100 - v) // Lower rank = higher score
                                },
                                {
                                    key: 'value',
                                    label: 'Value (ROI)',
                                    getValue: u => (u.stats.medianCTC.value / u.totalCost4Year) * 100,
                                    normalize: v => Math.min(100, v * 20) // Normalize ROI
                                },
                                {
                                    key: 'faculty',
                                    label: 'Faculty Ratio',
                                    getValue: u => parseInt(u.stats.facultyRatio.value?.split(':')[1]) || 15,
                                    normalize: v => Math.max(0, 100 - (v * 5)) // Lower ratio = better
                                },
                                {
                                    key: 'programs',
                                    label: 'Programs',
                                    getValue: u => u.totalPrograms,
                                    normalize: v => Math.min(100, (v / 150) * 100) // 150 max
                                }
                            ]}
                        />
                    </section>
                )}

                {/* Comparison Table */}
                <div className="compare-table-wrapper">
                    <table className="compare-table">
                        <thead>
                            <tr>
                                <th className="field-header"></th>
                                {selectedUnis.map((uni, index) => (
                                    <th key={uni.id} className="uni-header">
                                        <div className="uni-header-content">
                                            <button
                                                className="remove-btn"
                                                onClick={() => removeUniversity(index)}
                                                aria-label="Remove university"
                                            >
                                                ×
                                            </button>
                                            <img src={uni.image} alt="" className="uni-thumb" />
                                            <Link to={`/university/${uni.id}`} className="uni-name">
                                                {uni.shortName}
                                            </Link>
                                            <span className="uni-location">{uni.city}</span>
                                            <button
                                                className="change-btn"
                                                onClick={() => openSelector(index)}
                                            >
                                                Change
                                            </button>
                                        </div>
                                    </th>
                                ))}
                                {selectedUnis.length < 4 && (
                                    <th className="add-header">
                                        <button
                                            className="add-uni-btn"
                                            onClick={() => openSelector()}
                                        >
                                            <span className="add-icon">+</span>
                                            <span>Add University</span>
                                        </button>
                                    </th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {COMPARISON_FIELDS.map(section => (
                                <React.Fragment key={section.key}>
                                    <tr className="section-row">
                                        <td colSpan={selectedUnis.length + 2} className="section-header">
                                            {section.label}
                                        </td>
                                    </tr>
                                    {section.fields.map(field => {
                                        const bestId = getBestValue(selectedUnis, field);
                                        return (
                                            <tr key={field.key} className="data-row">
                                                <td className="field-label">{field.label}</td>
                                                {selectedUnis.map((uni) => (
                                                    <td
                                                        key={uni.id}
                                                        className={`field-value ${bestId === uni.id ? 'best-value' : ''}`}
                                                    >
                                                        <span className="value-text">{field.getValue(uni)}</span>
                                                        {field.getConfidence && (
                                                            <ConfidenceBadge
                                                                grade={field.getConfidence(uni)}
                                                                size="sm"
                                                                showTooltip={false}
                                                            />
                                                        )}
                                                        {bestId === uni.id && (
                                                            <span className="best-badge">Best</span>
                                                        )}
                                                    </td>
                                                ))}
                                                {selectedUnis.length < 4 && <td className="empty-cell"></td>}
                                            </tr>
                                        );
                                    })}
                                </React.Fragment>
                            ))}

                            {/* Top Recruiters */}
                            <tr className="section-row">
                                <td colSpan={selectedUnis.length + 2} className="section-header">
                                    Top Recruiters
                                </td>
                            </tr>
                            <tr className="data-row recruiters-row">
                                <td className="field-label">Companies</td>
                                {selectedUnis.map((uni) => (
                                    <td key={uni.id} className="field-value recruiters-cell">
                                        <div className="recruiter-tags">
                                            {uni.topRecruiters.slice(0, 4).map(r => (
                                                <span key={r} className="recruiter-tag">{r}</span>
                                            ))}
                                        </div>
                                    </td>
                                ))}
                                {selectedUnis.length < 4 && <td className="empty-cell"></td>}
                            </tr>

                            {/* Highlights */}
                            <tr className="section-row">
                                <td colSpan={selectedUnis.length + 2} className="section-header">
                                    Highlights
                                </td>
                            </tr>
                            <tr className="data-row highlights-row">
                                <td className="field-label">Key Points</td>
                                {selectedUnis.map((uni) => (
                                    <td key={uni.id} className="field-value highlights-cell">
                                        <ul className="highlights-list">
                                            {uni.highlights.map((h, i) => (
                                                <li key={i}><Icon name="check" size={12} className="check-icon" /> {h}</li>
                                            ))}
                                        </ul>
                                    </td>
                                ))}
                                {selectedUnis.length < 4 && <td className="empty-cell"></td>}
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Mobile Card View */}
                <div className="mobile-compare">
                    <div className="mobile-compare-cards">
                        {selectedUnis.filter(Boolean).map((uni, uniIndex) => {
                            // Compute best values for this comparison set
                            const getBestForField = (field) => {
                                if (!field.highlight) return null;
                                let bestVal = null;
                                let bestId = null;
                                selectedUnis.forEach(u => {
                                    const val = field.getValue(u);
                                    const num = parseFloat(String(val).replace(/[₹%,LK]/g, ''));
                                    if (!isNaN(num) && (bestVal === null || num > bestVal)) {
                                        bestVal = num;
                                        bestId = u.id;
                                    }
                                });
                                return bestId;
                            };

                            return (
                                <div key={uni.id} className="mobile-compare-card">
                                    <div className="mobile-card-header">
                                        <img src={uni.image} alt="" className="mobile-card-thumb" />
                                        <div className="mobile-card-info">
                                            <Link to={`/university/${uni.id}`} className="mobile-card-name">
                                                {uni.shortName}
                                            </Link>
                                            <span className="mobile-card-location">{uni.city}, {uni.state}</span>
                                        </div>
                                        <button
                                            className="mobile-card-remove"
                                            onClick={() => removeUniversity(uniIndex)}
                                            aria-label="Remove university"
                                        >
                                            ×
                                        </button>
                                    </div>
                                    <div className="mobile-card-body">
                                        {COMPARISON_FIELDS.map((section) => (
                                            <div key={section.key} className="mobile-card-section">
                                                <div className="mobile-section-title">{section.label}</div>
                                                {section.fields.map((field) => {
                                                    const value = field.getValue(uni);
                                                    const bestId = getBestForField(field);
                                                    const isBest = field.highlight && bestId === uni.id;
                                                    return (
                                                        <div key={field.key} className="mobile-stat-row">
                                                            <span className="mobile-stat-label">{field.label}</span>
                                                            <span className={`mobile-stat-value ${isBest ? 'best' : ''}`}>
                                                                {value}
                                                                {isBest && <> <Icon name="check" size={12} /></>}
                                                            </span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}

                        {/* Add University Button */}
                        {selectedUnis.length < 4 && (
                            <button
                                className="mobile-add-card"
                                onClick={() => openSelector(selectedUnis.length)}
                            >
                                <span className="add-icon">+</span>
                                <span>Add University</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div className="compare-actions">
                    {shortlist.length > 0 && (
                        <button
                            className="btn btn-primary"
                            onClick={addAllShortlisted}
                            title={`Add ${Math.min(shortlist.length, 4)} shortlisted universities`}
                        >
                            <Icon name="sparkles" size={14} /> Add Shortlisted ({Math.min(shortlist.length, 4)})
                        </button>
                    )}
                    <button
                        className="btn btn-secondary"
                        onClick={() => {
                            window.print();
                        }}
                        title="Print or save as PDF"
                    >
                        <Icon name="document" size={14} /> Export as PDF
                    </button>
                    <button
                        className="btn btn-secondary"
                        onClick={() => {
                            const url = `${window.location.origin}/compare?unis=${selectedUnis.map(u => u.id).join(',')}`;
                            navigator.clipboard.writeText(url).then(() => {
                                alert('✓ Share link copied to clipboard!');
                            }).catch(() => {
                                // Fallback for older browsers
                                prompt('Copy this link to share:', url);
                            });
                        }}
                        title="Copy share link"
                    >
                        <Icon name="link" size={14} /> Share Comparison
                    </button>
                </div>
            </div>

            {/* University Selector Modal */}
            {showSelector && (
                <div className="selector-overlay" onClick={() => setShowSelector(false)}>
                    <div className="selector-modal" onClick={e => e.stopPropagation()}>
                        <div className="selector-header">
                            <h3>Select University</h3>
                            <button className="close-btn" onClick={() => setShowSelector(false)}>×</button>
                        </div>
                        <div className="selector-list">
                            {universities
                                .filter(u => !selectedUnis.find(s => s.id === u.id))
                                .map(uni => (
                                    <button
                                        key={uni.id}
                                        className="selector-item"
                                        onClick={() => addUniversity(uni, selectorIndex)}
                                    >
                                        <img src={uni.image} alt="" className="selector-thumb" />
                                        <div className="selector-info">
                                            <span className="selector-name">{uni.shortName}</span>
                                            <span className="selector-location">{uni.city}, {uni.state}</span>
                                        </div>
                                        <div className="selector-stats">
                                            <span>{formatCurrency(uni.stats.annualCost.value)}/yr</span>
                                            <span>{uni.stats.placementRate.value}%</span>
                                        </div>
                                    </button>
                                ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
