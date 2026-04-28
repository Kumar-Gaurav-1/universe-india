import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { universities, formatCurrency } from '../data/universities';
import { useAuth } from '../context/AuthContext';
import { Icon } from '../components/Icon';
import './CostCalculator.css';

const INFLATION_RATE = 0.06; // 6% annual inflation
const OPPORTUNITY_COST_RATE = 0.08; // 8% opportunity cost (investing the money)

// City cost-of-living index (relative to average, 0 = base)
const CITY_COST_INDEX = {
    'Mumbai': 40,        // Expensive metro
    'New Delhi': 30,     // Expensive metro
    'Bangalore': 25,     // Tech hub premium
    'Gurgaon': 30,       // Delhi NCR
    'Pune': 15,          // Growing city
    'Hyderabad': 10,     // Moderate metro
    'Chennai': 10,       // Moderate metro
    'Kolkata': 0,        // Average
    'Kanpur': -10,       // Tier-2
    'Kharagpur': -20,    // Campus town
    'Roorkee': -20,      // Small town
    'Pilani': -30,       // Rural campus
    'Tiruchirappalli': -15, // Smaller city
    'Guwahati': -10,     // NE region
    'Vellore': -15,      // Campus focused
};

function getCityCostIndex(city) {
    // Check for exact match first
    if (CITY_COST_INDEX[city] !== undefined) return CITY_COST_INDEX[city];
    // Check for partial match
    for (const [key, value] of Object.entries(CITY_COST_INDEX)) {
        if (city.includes(key) || key.includes(city)) return value;
    }
    return 0; // Default to average
}

export default function CostCalculator() {
    const { user, isAuthenticated, openAuthModal } = useAuth();
    const [selectedUni, setSelectedUni] = useState(universities[0]);
    const [startYear, setStartYear] = useState(2026);
    const [duration, setDuration] = useState(4);
    const [includeOpportunityCost, setIncludeOpportunityCost] = useState(true);
    const [livingAdjustment, setLivingAdjustment] = useState(() => getCityCostIndex(universities[0].city));
    const [scholarshipAmount, setScholarshipAmount] = useState(0);
    const [loanAmount, setLoanAmount] = useState(0);
    const [loanInterest, setLoanInterest] = useState(8.5);
    const [loanTenure, setLoanTenure] = useState(10); // years (5-20)
    const [autoAdjust, setAutoAdjust] = useState(true); // Auto-adjust living cost by city

    // Auto-adjust living cost when university changes
    const suggestedAdjustment = getCityCostIndex(selectedUni.city);
    useEffect(() => {
        if (autoAdjust) {
            setLivingAdjustment(suggestedAdjustment);
        }
    }, [selectedUni, autoAdjust, suggestedAdjustment]);

    // Get user's budget from preferences
    const userBudget = user?.preferences?.budgetMax || null;
    const userAnnualBudget = userBudget ? userBudget * duration : null;

    // Calculate year-by-year costs
    const yearlyBreakdown = useMemo(() => {
        const breakdown = [];
        let cumulativeNominal = 0;
        let cumulativeReal = 0;

        const baseCost = selectedUni.stats.annualCost.value;
        const baseTuition = selectedUni.stats.annualCost.breakdown.tuition;
        const baseLiving = baseCost - baseTuition;

        for (let i = 0; i < duration; i++) {
            const year = startYear + i;

            // Apply inflation to costs
            const tuition = baseTuition * Math.pow(1 + INFLATION_RATE, i);
            const living = baseLiving * (1 + livingAdjustment / 100) * Math.pow(1 + INFLATION_RATE, i);
            const annualScholarship = scholarshipAmount / duration;

            const nominalCost = tuition + living - annualScholarship;

            // Calculate real cost (opportunity cost of money)
            const realCost = includeOpportunityCost
                ? nominalCost * Math.pow(1 + OPPORTUNITY_COST_RATE, duration - i)
                : nominalCost;

            cumulativeNominal += nominalCost;
            cumulativeReal += realCost;

            breakdown.push({
                year,
                tuition: Math.round(tuition),
                living: Math.round(living),
                scholarship: Math.round(annualScholarship),
                nominal: Math.round(nominalCost),
                real: Math.round(realCost),
                cumulativeNominal: Math.round(cumulativeNominal),
                cumulativeReal: Math.round(cumulativeReal)
            });
        }

        return breakdown;
    }, [selectedUni, startYear, duration, includeOpportunityCost, livingAdjustment, scholarshipAmount]);

    // Calculate loan repayment
    const loanBreakdown = useMemo(() => {
        if (loanAmount <= 0) return null;

        const monthlyRate = loanInterest / 100 / 12;
        const tenureMonths = loanTenure * 12;
        const emi = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) /
            (Math.pow(1 + monthlyRate, tenureMonths) - 1);
        const totalRepayment = emi * tenureMonths;
        const totalInterest = totalRepayment - loanAmount;

        // Section 80E tax benefit calculation
        // Interest paid on education loan is fully deductible for up to 8 years
        // Assuming 30% tax bracket for maximum benefit
        const taxBracket = 0.30; // 30% (highest common bracket)
        const maxYearsDeduction = Math.min(loanTenure, 8); // Max 8 years deduction
        const yearlyInterest = totalInterest / loanTenure;
        const taxBenefitInterest = yearlyInterest * maxYearsDeduction;
        const taxSaved = Math.round(taxBenefitInterest * taxBracket);
        const effectiveInterest = totalInterest - taxSaved;
        const effectiveRate = ((totalRepayment - taxSaved - loanAmount) / loanAmount / loanTenure * 100);

        return {
            principal: loanAmount,
            emi: Math.round(emi),
            tenure: loanTenure,
            totalInterest: Math.round(totalInterest),
            totalRepayment: Math.round(totalRepayment),
            // Section 80E benefits
            taxBenefitYears: maxYearsDeduction,
            taxSaved: taxSaved,
            effectiveInterest: Math.round(effectiveInterest),
            effectiveRate: effectiveRate.toFixed(2)
        };
    }, [loanAmount, loanInterest, loanTenure]);

    const totalNominal = yearlyBreakdown[yearlyBreakdown.length - 1]?.cumulativeNominal || 0;
    const totalReal = yearlyBreakdown[yearlyBreakdown.length - 1]?.cumulativeReal || 0;

    // ROI calculation
    const medianSalary = selectedUni.stats.medianCTC.value;
    const paybackPeriod = totalNominal / (medianSalary * 0.3); // Assuming 30% savings rate
    const roi5Year = ((medianSalary * 5) - totalNominal) / totalNominal * 100;

    return (
        <div className="cost-calculator">
            <div className="container">
                <header className="calculator-header">
                    <h1 className="text-display-2">True Total Cost Calculator</h1>
                    <p className="text-body-large text-secondary-color">
                        See your real investment with inflation, opportunity cost, and loan projections
                    </p>
                </header>

                <div className="calculator-layout">
                    {/* Configuration Panel */}
                    <aside className="config-panel">
                        <div className="config-section">
                            <label className="config-label">Select University</label>
                            <select
                                value={selectedUni.id}
                                onChange={(e) => setSelectedUni(universities.find(u => u.id === e.target.value))}
                                className="config-select"
                            >
                                {universities.map(uni => (
                                    <option key={uni.id} value={uni.id}>
                                        {uni.shortName} ({formatCurrency(uni.stats.annualCost.value)}/yr)
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="config-section">
                            <label className="config-label">Start Year</label>
                            <select
                                value={startYear}
                                onChange={(e) => setStartYear(parseInt(e.target.value))}
                                className="config-select"
                            >
                                {[2025, 2026, 2027, 2028].map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </div>

                        <div className="config-section">
                            <label className="config-label">Program Duration</label>
                            <div className="duration-buttons">
                                {[3, 4, 5].map(d => (
                                    <button
                                        key={d}
                                        className={`duration-btn ${duration === d ? 'active' : ''}`}
                                        onClick={() => setDuration(d)}
                                    >
                                        {d} years
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="config-section">
                            <label className="config-label">
                                Living Cost Adjustment
                                <span className="city-indicator" title={`Auto-adjusted for ${selectedUni.city}`}>
                                    <Icon name="pin" size={14} /> {selectedUni.city}
                                </span>
                            </label>
                            <input
                                type="range"
                                min="-50"
                                max="100"
                                value={livingAdjustment}
                                onChange={(e) => {
                                    setAutoAdjust(false);
                                    setLivingAdjustment(parseInt(e.target.value));
                                }}
                                className="config-slider"
                                aria-label="Living cost adjustment percentage"
                                aria-valuetext={`${livingAdjustment > 0 ? '+' : ''}${livingAdjustment}% adjustment`}
                            />
                            <div className="slider-labels">
                                <span>Frugal (-50%)</span>
                                <span className={`slider-value ${livingAdjustment > 0 ? 'positive' : livingAdjustment < 0 ? 'negative' : ''}`}>
                                    {livingAdjustment > 0 ? '+' : ''}{livingAdjustment}%
                                </span>
                                <span>Premium (+100%)</span>
                            </div>
                            {!autoAdjust && livingAdjustment !== suggestedAdjustment && (
                                <button
                                    className="reset-city-cost"
                                    onClick={() => setAutoAdjust(true)}
                                >
                                    ↺ Reset to city average ({suggestedAdjustment > 0 ? '+' : ''}{suggestedAdjustment}%)
                                </button>
                            )}
                        </div>

                        <div className="config-section">
                            <label className="config-label">Scholarship Amount (Total)</label>
                            <input
                                type="number"
                                value={scholarshipAmount}
                                onChange={(e) => setScholarshipAmount(parseInt(e.target.value) || 0)}
                                className="config-input"
                                placeholder="₹0"
                            />
                        </div>

                        <div className="config-section">
                            <label className="config-toggle">
                                <input
                                    type="checkbox"
                                    checked={includeOpportunityCost}
                                    onChange={(e) => setIncludeOpportunityCost(e.target.checked)}
                                />
                                <span className="toggle-slider"></span>
                                <span className="toggle-label">Include opportunity cost (8%)</span>
                            </label>
                        </div>

                        <div className="divider"></div>

                        <div className="config-section">
                            <label className="config-label">Education Loan Amount</label>
                            <input
                                type="number"
                                value={loanAmount}
                                onChange={(e) => setLoanAmount(parseInt(e.target.value) || 0)}
                                className="config-input"
                                placeholder="₹0"
                            />
                        </div>

                        {loanAmount > 0 && (
                            <>
                                <div className="config-section">
                                    <label className="config-label">Loan Interest Rate (%)</label>
                                    <input
                                        type="number"
                                        value={loanInterest}
                                        onChange={(e) => setLoanInterest(parseFloat(e.target.value) || 8.5)}
                                        className="config-input"
                                        step="0.1"
                                        min="5"
                                        max="15"
                                    />
                                </div>
                                <div className="config-section">
                                    <label className="config-label">Loan Tenure: {loanTenure} years</label>
                                    <input
                                        type="range"
                                        min="5"
                                        max="20"
                                        value={loanTenure}
                                        onChange={(e) => setLoanTenure(parseInt(e.target.value))}
                                        className="slider"
                                        aria-label="Loan tenure in years"
                                    />
                                    <div className="slider-labels">
                                        <span>5 yrs</span>
                                        <span>20 yrs</span>
                                    </div>
                                </div>
                            </>
                        )}
                    </aside>

                    {/* Results Panel */}
                    <main className="results-panel">
                        {/* Summary Cards */}
                        <div className="summary-cards">
                            <div className="summary-card primary">
                                <span className="summary-label">Total Investment {duration} Years</span>
                                <span className="summary-value">{formatCurrency(totalNominal)}</span>
                                {includeOpportunityCost && (
                                    <span className="summary-note">
                                        Real value: {formatCurrency(totalReal)} (with 8% opportunity cost)
                                    </span>
                                )}
                            </div>

                            <div className="summary-card">
                                <span className="summary-label">Expected ROI (5 Years)</span>
                                <span className="summary-value positive">+{roi5Year.toFixed(0)}%</span>
                                <span className="summary-note">Based on median CTC {formatCurrency(medianSalary)}</span>
                            </div>

                            <div className="summary-card">
                                <span className="summary-label">Payback Period</span>
                                <span className="summary-value">{paybackPeriod.toFixed(1)} years</span>
                                <span className="summary-note">Assuming 30% savings rate</span>
                            </div>
                        </div>

                        {/* Budget Comparison - For Authenticated Users */}
                        {isAuthenticated && userBudget && (
                            <div className={`budget-comparison ${totalNominal <= userAnnualBudget ? 'within-budget' : 'over-budget'}`}>
                                <div className="budget-status">
                                    <span className="budget-icon">
                                        {totalNominal <= userAnnualBudget ? <Icon name="checkCircle" size={20} /> : <Icon name="bell" size={20} />}
                                    </span>
                                    <div className="budget-text">
                                        <span className="budget-title">
                                            {totalNominal <= userAnnualBudget
                                                ? 'Within Your Budget'
                                                : 'Exceeds Your Budget'}
                                        </span>
                                        <span className="budget-detail">
                                            Your {duration}-year budget: {formatCurrency(userAnnualBudget)}
                                            {totalNominal > userAnnualBudget && (
                                                <> · Over by {formatCurrency(totalNominal - userAnnualBudget)}</>
                                            )}
                                        </span>
                                    </div>
                                </div>
                                <Link to="/profile" className="budget-edit-link">
                                    Edit Budget →
                                </Link>
                            </div>
                        )}

                        {/* Login Prompt - For Anonymous Users */}
                        {!isAuthenticated && (
                            <div className="login-prompt-card">
                                <div className="login-prompt-content">
                                    <span className="login-prompt-icon"><Icon name="calculator" size={24} /></span>
                                    <div className="login-prompt-text">
                                        <span className="login-prompt-title">Set your budget</span>
                                        <span className="login-prompt-detail">
                                            Create an account to compare costs against your personal budget
                                        </span>
                                    </div>
                                </div>
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => openAuthModal('signup')}
                                >
                                    Sign Up Free
                                </button>
                            </div>
                        )}

                        {/* Year-by-Year Breakdown */}
                        <div className="breakdown-section">
                            <h3>Year-by-Year Breakdown</h3>
                            <p className="breakdown-note">Including {INFLATION_RATE * 100}% annual inflation</p>

                            <table className="breakdown-table">
                                <thead>
                                    <tr>
                                        <th>Year</th>
                                        <th>Tuition</th>
                                        <th>Living</th>
                                        <th>Scholarship</th>
                                        <th>Net Cost</th>
                                        <th>Cumulative</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {yearlyBreakdown.map((row) => (
                                        <tr key={row.year}>
                                            <td className="year-cell">{row.year}-{(row.year + 1).toString().slice(-2)}</td>
                                            <td>{formatCurrency(row.tuition)}</td>
                                            <td>{formatCurrency(row.living)}</td>
                                            <td className="scholarship-cell">
                                                {row.scholarship > 0 ? `-${formatCurrency(row.scholarship)}` : '—'}
                                            </td>
                                            <td className="net-cell">{formatCurrency(row.nominal)}</td>
                                            <td className="cumulative-cell">{formatCurrency(row.cumulativeNominal)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Cost Visualization */}
                        <div className="cost-chart">
                            <h3>Cost Distribution</h3>
                            <div className="stacked-bar">
                                {yearlyBreakdown.map((row, i) => {
                                    const total = row.tuition + row.living;
                                    const tuitionWidth = (row.tuition / total) * 100;

                                    return (
                                        <div key={row.year} className="bar-group">
                                            <div className="bar-container">
                                                <div
                                                    className="bar-segment tuition"
                                                    style={{ width: `${tuitionWidth}%` }}
                                                ></div>
                                                <div
                                                    className="bar-segment living"
                                                    style={{ width: `${100 - tuitionWidth}%` }}
                                                ></div>
                                            </div>
                                            <span className="bar-label">Y{i + 1}</span>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="chart-legend">
                                <span className="legend-item">
                                    <span className="legend-color tuition"></span> Tuition
                                </span>
                                <span className="legend-item">
                                    <span className="legend-color living"></span> Living
                                </span>
                            </div>
                        </div>

                        {/* Loan Section */}
                        {loanBreakdown && (
                            <div className="loan-section">
                                <h3>Education Loan Summary</h3>
                                <div className="loan-grid">
                                    <div className="loan-stat">
                                        <span className="loan-label">Principal</span>
                                        <span className="loan-value">{formatCurrency(loanBreakdown.principal)}</span>
                                    </div>
                                    <div className="loan-stat">
                                        <span className="loan-label">Monthly EMI</span>
                                        <span className="loan-value">{formatCurrency(loanBreakdown.emi)}</span>
                                    </div>
                                    <div className="loan-stat">
                                        <span className="loan-label">Tenure</span>
                                        <span className="loan-value">{loanBreakdown.tenure} years</span>
                                    </div>
                                    <div className="loan-stat">
                                        <span className="loan-label">Total Interest</span>
                                        <span className="loan-value negative">{formatCurrency(loanBreakdown.totalInterest)}</span>
                                    </div>
                                    <div className="loan-stat highlight">
                                        <span className="loan-label">Total Repayment</span>
                                        <span className="loan-value">{formatCurrency(loanBreakdown.totalRepayment)}</span>
                                    </div>
                                </div>
                                <p className="loan-tip">
                                    <Icon name="innovation" size={14} /> Tip: Pay more than EMI when possible to reduce interest burden
                                </p>

                                {/* Section 80E Tax Benefit */}
                                <div className="tax-benefit-section">
                                    <h4 className="tax-benefit-title">
                                        <Icon name="scale" size={14} /> Section 80E Tax Benefit
                                        <span className="tax-info" title="Interest on education loan is fully deductible for up to 8 years. Calculated at 30% tax bracket.">ⓘ</span>
                                    </h4>
                                    <div className="tax-stats">
                                        <div className="tax-stat">
                                            <span className="tax-label">Deduction Period</span>
                                            <span className="tax-value">{loanBreakdown.taxBenefitYears} years</span>
                                        </div>
                                        <div className="tax-stat positive">
                                            <span className="tax-label">Tax Saved (@ 30%)</span>
                                            <span className="tax-value">{formatCurrency(loanBreakdown.taxSaved)}</span>
                                        </div>
                                        <div className="tax-stat">
                                            <span className="tax-label">Effective Interest</span>
                                            <span className="tax-value">{formatCurrency(loanBreakdown.effectiveInterest)}</span>
                                        </div>
                                        <div className="tax-stat highlight">
                                            <span className="tax-label">Effective Rate</span>
                                            <span className="tax-value">{loanBreakdown.effectiveRate}% p.a.</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="calculator-actions">
                            <Link to={`/university/${selectedUni.id}`} className="btn btn-primary">
                                View {selectedUni.shortName} Profile
                            </Link>
                            <button
                                className="btn btn-secondary"
                                onClick={() => window.print()}
                                aria-label="Download cost analysis as PDF"
                            >
                                <Icon name="document" size={14} /> Download Analysis
                            </button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
