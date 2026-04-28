import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import UniversityCard from '../components/UniversityCard';
import SkeletonCard from '../components/SkeletonCard';
import SearchBar from '../components/SearchBar';
import { universities, states, cities, categories } from '../data/universities';
import { useAuth } from '../context/AuthContext';
import { Icon } from '../components/Icon';
import './Universities.css';

export default function Universities() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { user } = useAuth();

    // Initialize state from URL params or defaults
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [selectedStates, setSelectedStates] = useState(() => {
        const statesParam = searchParams.get('states');
        return statesParam ? statesParam.split(',') : [];
    });
    const [selectedCities, setSelectedCities] = useState(() => {
        const citiesParam = searchParams.get('cities');
        return citiesParam ? citiesParam.split(',') : [];
    });
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
    const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'ranking');
    const [showFilters, setShowFilters] = useState(false);
    const [jeeMainRank, setJeeMainRank] = useState(searchParams.get('jeeMain') || user?.profile?.jeeMainRank || '');
    const [jeeAdvancedRank, setJeeAdvancedRank] = useState(searchParams.get('jeeAdv') || user?.profile?.jeeAdvancedRank || '');
    const [neetRank, setNeetRank] = useState(searchParams.get('neet') || user?.profile?.neetRank || '');
    const [catPercentile, setCatPercentile] = useState(searchParams.get('cat') || user?.profile?.catPercentile || '');
    const [gateScore, setGateScore] = useState(searchParams.get('gate') || user?.profile?.gateScore || '');
    const [examType, setExamType] = useState(searchParams.get('exam') || 'jee');
    const [userCategory, setUserCategory] = useState(searchParams.get('userCat') || user?.profile?.category || 'General');
    const [feeRangeMax, setFeeRangeMax] = useState(parseInt(searchParams.get('maxFee')) || 500000);
    const [letterFilter, setLetterFilter] = useState(searchParams.get('letter') || '');
    const [currentPage, setCurrentPage] = useState(parseInt(searchParams.get('page')) || 1);
    const [isLoading, setIsLoading] = useState(false);
    const ITEMS_PER_PAGE = 12;

    // Sync filter state to URL
    useEffect(() => {
        const params = new URLSearchParams();

        if (searchQuery) params.set('q', searchQuery);
        if (selectedStates.length > 0) params.set('states', selectedStates.join(','));
        if (selectedCities.length > 0) params.set('cities', selectedCities.join(','));
        if (selectedCategory) params.set('category', selectedCategory);
        if (sortBy !== 'ranking') params.set('sort', sortBy);
        if (examType !== 'jee') params.set('exam', examType);
        if (jeeMainRank) params.set('jeeMain', jeeMainRank);
        if (jeeAdvancedRank) params.set('jeeAdv', jeeAdvancedRank);
        if (neetRank) params.set('neet', neetRank);
        if (catPercentile) params.set('cat', catPercentile);
        if (gateScore) params.set('gate', gateScore);
        if (userCategory !== 'General') params.set('userCat', userCategory);
        if (feeRangeMax !== 500000) params.set('maxFee', feeRangeMax.toString());
        if (letterFilter) params.set('letter', letterFilter);
        if (currentPage > 1) params.set('page', currentPage.toString());

        setSearchParams(params, { replace: true });
    }, [searchQuery, selectedStates, selectedCities, selectedCategory, sortBy, examType, jeeMainRank, jeeAdvancedRank, neetRank, catPercentile, gateScore, userCategory, feeRangeMax, letterFilter, currentPage, setSearchParams]);

    // Brief loading state when filters change for visual feedback
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, [searchQuery, selectedStates, selectedCities, selectedCategory, sortBy, jeeMainRank, jeeAdvancedRank, neetRank, catPercentile, gateScore, examType, userCategory, feeRangeMax, letterFilter]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedStates, selectedCities, selectedCategory, sortBy, jeeMainRank, jeeAdvancedRank, neetRank, catPercentile, gateScore, examType, userCategory, feeRangeMax, letterFilter]);

    const filteredUniversities = useMemo(() => {
        let result = [...universities];

        // Search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(u =>
                u.name.toLowerCase().includes(query) ||
                u.shortName.toLowerCase().includes(query) ||
                u.city.toLowerCase().includes(query) ||
                u.state.toLowerCase().includes(query)
            );
        }

        // Alphabet filter - filter by starting letter of name or shortName
        if (letterFilter) {
            result = result.filter(u =>
                u.name.toUpperCase().startsWith(letterFilter) ||
                u.shortName.toUpperCase().startsWith(letterFilter)
            );
        }

        // State filter
        if (selectedStates.length > 0) {
            result = result.filter(u => selectedStates.includes(u.state));
        }

        // City filter
        if (selectedCities.length > 0) {
            result = result.filter(u => selectedCities.includes(u.city));
        }

        // Category filter
        if (selectedCategory) {
            const category = categories.find(c => c.id === selectedCategory);
            if (category) {
                result = result.filter(u => {
                    const categoryName = category.name.toLowerCase();
                    const uniType = u.type.toLowerCase();
                    const uniPrograms = u.programs.map(p => p.toLowerCase()).join(' ');
                    return uniType.includes(categoryName) ||
                        uniPrograms.includes(categoryName) ||
                        (categoryName === 'engineering' && u.programs.some(p => p.includes('Tech') || p.includes('B.E'))) ||
                        (categoryName === 'medical' && u.programs.some(p => p.includes('MBBS') || p.includes('Medical'))) ||
                        (categoryName === 'management' && u.programs.some(p => p.includes('MBA') || p.includes('BBA'))) ||
                        (categoryName === 'science' && u.programs.some(p => p.includes('M.Sc') || p.includes('B.Sc')));
                });
            }
        }

        // Rank-based filter - filter by eligibility based on selected exam type
        const categoryKey = userCategory === 'OBC' ? 'obc' : userCategory === 'SC' ? 'sc' : userCategory === 'ST' ? 'st' : userCategory === 'EWS' ? 'ews' : 'general';

        if (examType === 'jee' && (jeeAdvancedRank || jeeMainRank)) {
            const rank = parseInt(jeeAdvancedRank || jeeMainRank);
            const isAdvanced = !!jeeAdvancedRank;

            result = result.filter(u => {
                if (!u.admissions?.cutoffs?.branches) return true; // Show if no cutoff data

                // Check if eligible for any branch based on exam type
                const isIIT = u.shortName?.includes('IIT');
                if (isAdvanced && isIIT) {
                    // For JEE Advanced - check IITs
                    return Object.values(u.admissions.cutoffs.branches).some(branch => {
                        const closing = branch[categoryKey]?.closing;
                        return closing && rank <= closing;
                    });
                } else if (!isAdvanced && !isIIT) {
                    // For JEE Main - check NITs and other colleges
                    return Object.values(u.admissions.cutoffs.branches).some(branch => {
                        const closing = branch[categoryKey]?.closing;
                        return closing && rank <= closing;
                    });
                }
                return true; // Show if exam type doesn't match
            });
        }

        // NEET rank-based filter for medical colleges
        if (examType === 'neet' && neetRank) {
            const rank = parseInt(neetRank);
            result = result.filter(u => {
                // Filter for medical colleges only
                const hasMedicalPrograms = u.programs?.some(p =>
                    p.includes('MBBS') || p.includes('BDS') || p.includes('Medical')
                );
                if (!hasMedicalPrograms) return false;

                // If university has NEET cutoff data, check eligibility
                if (u.admissions?.cutoffs?.neet) {
                    const cutoff = u.admissions.cutoffs.neet[categoryKey]?.closing;
                    return cutoff ? rank <= cutoff : true;
                }
                return true; // Show medical colleges without cutoff data
            });
        }

        // CAT percentile-based filter for MBA programs
        if (examType === 'cat' && catPercentile) {
            const percentile = parseFloat(catPercentile);
            result = result.filter(u => {
                // Filter for management colleges/programs only
                const hasManagementPrograms = u.programs?.some(p =>
                    p.includes('MBA') || p.includes('PGDM') || p.includes('BBA')
                );
                if (!hasManagementPrograms) return false;

                // If university has CAT cutoff data, check eligibility
                if (u.admissions?.cutoffs?.cat) {
                    const cutoff = u.admissions.cutoffs.cat[categoryKey]?.minimum;
                    return cutoff ? percentile >= cutoff : true;
                }
                return true; // Show management colleges without cutoff data
            });
        }

        // GATE score-based filter for M.Tech programs
        if (examType === 'gate' && gateScore) {
            const score = parseFloat(gateScore);
            result = result.filter(u => {
                // Filter for engineering/technical colleges with M.Tech programs
                const hasTechPrograms = u.programs?.some(p =>
                    p.includes('M.Tech') || p.includes('M.E') || p.includes('MTech')
                );
                if (!hasTechPrograms) return false;

                // If university has GATE cutoff data, check eligibility
                if (u.admissions?.cutoffs?.gate) {
                    const cutoff = u.admissions.cutoffs.gate[categoryKey]?.minimum;
                    return cutoff ? score >= cutoff : true;
                }
                return true; // Show tech colleges without cutoff data
            });
        }

        // Fee range filter
        if (feeRangeMax < 500000) {
            result = result.filter(u => u.stats.annualCost.value <= feeRangeMax);
        }

        // Sort
        switch (sortBy) {
            case 'ranking':
                result.sort((a, b) => (a.rankings.nirf || 999) - (b.rankings.nirf || 999));
                break;
            case 'cost-low':
                result.sort((a, b) => a.stats.annualCost.value - b.stats.annualCost.value);
                break;
            case 'cost-high':
                result.sort((a, b) => b.stats.annualCost.value - a.stats.annualCost.value);
                break;
            case 'placement':
                result.sort((a, b) => b.stats.placementRate.value - a.stats.placementRate.value);
                break;
            case 'salary':
                result.sort((a, b) => b.stats.medianCTC.value - a.stats.medianCTC.value);
                break;
            default:
                break;
        }

        return result;
    }, [searchQuery, selectedStates, selectedCities, selectedCategory, sortBy, jeeMainRank, jeeAdvancedRank, neetRank, catPercentile, gateScore, examType, userCategory, feeRangeMax, letterFilter]);

    // Paginated results
    const paginatedUniversities = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredUniversities.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredUniversities, currentPage]);

    const totalPages = Math.ceil(filteredUniversities.length / ITEMS_PER_PAGE);

    const toggleState = (state) => {
        setSelectedStates(prev =>
            prev.includes(state)
                ? prev.filter(s => s !== state)
                : [...prev, state]
        );
    };

    const toggleCity = (city) => {
        setSelectedCities(prev =>
            prev.includes(city)
                ? prev.filter(c => c !== city)
                : [...prev, city]
        );
    };

    const clearFilters = () => {
        setSelectedStates([]);
        setSelectedCities([]);
        setSelectedCategory('');
        setSearchQuery('');
        setJeeMainRank('');
        setJeeAdvancedRank('');
        setNeetRank('');
        setCatPercentile('');
        setGateScore('');
        setExamType('jee');
        setFeeRangeMax(500000);
        setLetterFilter('');
    };

    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    return (
        <div className="universities-page">
            {/* Header */}
            <section className="universities-header" aria-label="Page header">
                <div className="container">
                    <h1 className="page-title">Universities A-Z</h1>
                    <p className="page-subtitle">
                        Explore {universities.length}+ universities with verified data
                    </p>

                    <div className="header-search">
                        <div className="search-wrapper">
                            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            <input
                                type="text"
                                className="input search-input"
                                placeholder="Search universities, cities, programs..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                aria-label="Search universities, cities, and programs"
                            />
                        </div>
                    </div>

                    {/* Alphabet Navigation */}
                    <div className="alphabet-nav">
                        <button
                            className={`alphabet-btn ${letterFilter === '' ? 'active' : ''}`}
                            onClick={() => setLetterFilter('')}
                        >
                            All
                        </button>
                        {alphabet.map(letter => (
                            <button
                                key={letter}
                                className={`alphabet-btn ${letterFilter === letter ? 'active' : ''}`}
                                onClick={() => setLetterFilter(letterFilter === letter ? '' : letter)}
                                aria-label={`Filter by letter ${letter}`}
                                aria-pressed={letterFilter === letter}
                            >
                                {letter}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <div className="universities-content">
                <div className="container">
                    <div className="content-layout">
                        {/* Mobile Filter Overlay */}
                        <div
                            className={`mobile-filter-overlay ${showFilters ? 'show' : ''}`}
                            onClick={() => setShowFilters(false)}
                        />

                        {/* Sidebar Filters */}
                        <aside className={`filters-sidebar ${showFilters ? 'show' : ''}`} aria-label="Filter universities">
                            <div className="filters-header">
                                <h3>Filters</h3>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    {(selectedStates.length > 0 || selectedCategory || jeeMainRank || jeeAdvancedRank) && (
                                        <button className="clear-filters" onClick={clearFilters}>
                                            Clear all
                                        </button>
                                    )}
                                    <button
                                        className="mobile-filter-close"
                                        onClick={() => setShowFilters(false)}
                                        aria-label="Close filters"
                                    >
                                        <Icon name="xMark" size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Find by Rank */}
                            <div className="filter-group rank-finder">
                                <h4 className="filter-title"><Icon name="target" size={16} /> Find by Rank/Score</h4>
                                <p className="filter-hint">Select exam and enter your rank to find eligible colleges</p>

                                {/* Exam Type Selector */}
                                <div className="exam-type-selector">
                                    <button
                                        className={`exam-btn ${examType === 'jee' ? 'active' : ''}`}
                                        onClick={() => setExamType('jee')}
                                    >
                                        JEE
                                    </button>
                                    <button
                                        className={`exam-btn ${examType === 'neet' ? 'active' : ''}`}
                                        onClick={() => setExamType('neet')}
                                    >
                                        NEET
                                    </button>
                                    <button
                                        className={`exam-btn ${examType === 'cat' ? 'active' : ''}`}
                                        onClick={() => setExamType('cat')}
                                    >
                                        CAT
                                    </button>
                                    <button
                                        className={`exam-btn ${examType === 'gate' ? 'active' : ''}`}
                                        onClick={() => setExamType('gate')}
                                    >
                                        GATE
                                    </button>
                                </div>

                                <div className="rank-inputs">
                                    {examType === 'jee' && (
                                        <>
                                            <div className="rank-field">
                                                <label>JEE Advanced Rank</label>
                                                <input
                                                    type="number"
                                                    className="input"
                                                    value={jeeAdvancedRank}
                                                    onChange={(e) => setJeeAdvancedRank(e.target.value)}
                                                    placeholder="e.g., 500"
                                                />
                                            </div>
                                            <div className="rank-field">
                                                <label>JEE Main Rank</label>
                                                <input
                                                    type="number"
                                                    className="input"
                                                    value={jeeMainRank}
                                                    onChange={(e) => setJeeMainRank(e.target.value)}
                                                    placeholder="e.g., 5000"
                                                />
                                            </div>
                                        </>
                                    )}
                                    {examType === 'neet' && (
                                        <div className="rank-field">
                                            <label>NEET Rank</label>
                                            <input
                                                type="number"
                                                className="input"
                                                value={neetRank}
                                                onChange={(e) => setNeetRank(e.target.value)}
                                                placeholder="e.g., 1000"
                                            />
                                            <small className="filter-note">For MBBS/BDS admissions</small>
                                        </div>
                                    )}
                                    {examType === 'cat' && (
                                        <div className="rank-field">
                                            <label>CAT Percentile</label>
                                            <input
                                                type="number"
                                                className="input"
                                                value={catPercentile}
                                                onChange={(e) => setCatPercentile(e.target.value)}
                                                placeholder="e.g., 95"
                                                step="0.1"
                                                max="100"
                                            />
                                            <small className="filter-note">For MBA admissions</small>
                                        </div>
                                    )}
                                    {examType === 'gate' && (
                                        <div className="rank-field">
                                            <label>GATE Score</label>
                                            <input
                                                type="number"
                                                className="input"
                                                value={gateScore}
                                                onChange={(e) => setGateScore(e.target.value)}
                                                placeholder="e.g., 650"
                                            />
                                            <small className="filter-note">For M.Tech/PSU admissions</small>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Fee Range Filter - moved before Category */}
                            <div className="filter-group">
                                <h4 className="filter-title"><Icon name="calculator" size={16} /> Annual Fee Budget</h4>
                                <div className="fee-slider">
                                    <div className="fee-value-display">
                                        <span className="fee-amount">₹{(feeRangeMax / 100000).toFixed(1)}L</span>
                                        <span className="fee-label">/year max</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="50000"
                                        max="500000"
                                        step="25000"
                                        value={feeRangeMax}
                                        onChange={(e) => setFeeRangeMax(parseInt(e.target.value))}
                                        className="slider"
                                        aria-label="Maximum annual fee budget"
                                        aria-valuetext={`Maximum ${(feeRangeMax / 100000).toFixed(1)} lakh rupees per year`}
                                    />
                                    <div className="fee-range-labels">
                                        <span>₹50K</span>
                                        <span>₹5L+</span>
                                    </div>
                                </div>
                            </div>

                            {/* Reservation Category Selection */}
                            <div className="filter-group">
                                <h4 className="filter-title"><Icon name="userGroup" size={16} /> Reservation Category</h4>
                                <select
                                    className="input"
                                    value={userCategory}
                                    onChange={(e) => setUserCategory(e.target.value)}
                                    style={{ width: '100%' }}
                                >
                                    <option value="General">General</option>
                                    <option value="EWS">EWS</option>
                                    <option value="OBC">OBC</option>
                                    <option value="SC">SC</option>
                                    <option value="ST">ST</option>
                                </select>
                            </div>

                            {/* State Filter */}
                            <div className="filter-group">
                                <h4 className="filter-title"><Icon name="pin" size={16} /> State</h4>
                                <div className="filter-options">
                                    {states.map(state => (
                                        <label key={state} className="filter-option">
                                            <input
                                                type="checkbox"
                                                checked={selectedStates.includes(state)}
                                                onChange={() => toggleState(state)}
                                            />
                                            <span className="checkmark"></span>
                                            <span className="option-label">{state}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* City Filter */}
                            <div className="filter-group">
                                <h4 className="filter-title"><Icon name="building" size={16} /> City</h4>
                                <div className="filter-options">
                                    {cities.map(city => (
                                        <label key={city} className="filter-option">
                                            <input
                                                type="checkbox"
                                                checked={selectedCities.includes(city)}
                                                onChange={() => toggleCity(city)}
                                            />
                                            <span className="checkmark"></span>
                                            <span className="option-label">{city}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* University Type Filter */}
                            <div className="filter-group">
                                <h4 className="filter-title"><Icon name="building" size={16} /> University Type</h4>
                                <div className="filter-pills">
                                    {categories.map(cat => (
                                        <button
                                            key={cat.id}
                                            className={`pill ${selectedCategory === cat.id ? 'active' : ''}`}
                                            onClick={() => setSelectedCategory(
                                                selectedCategory === cat.id ? '' : cat.id
                                            )}
                                        >
                                            <Icon name={cat.icon} size={14} /> {cat.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile Apply Button */}
                            <div className="mobile-apply-filters">
                                <button
                                    className="btn btn-primary"
                                    onClick={() => setShowFilters(false)}
                                >
                                    Show {filteredUniversities.length} Results
                                </button>
                            </div>
                        </aside>

                        {/* Results */}
                        <main className="results-main" aria-label="Search results">
                            <div className="results-header">
                                <div className="results-count">
                                    <strong>{filteredUniversities.length}</strong> universities found
                                    {selectedStates.length > 0 && (
                                        <span className="active-filters">
                                            in {selectedStates.join(', ')}
                                        </span>
                                    )}
                                </div>

                                <div className="results-actions">
                                    <button
                                        className="btn btn-secondary btn-sm mobile-filter-btn"
                                        onClick={() => setShowFilters(!showFilters)}
                                    >
                                        Filters {selectedStates.length > 0 && `(${selectedStates.length})`}
                                    </button>

                                    <div className="sort-dropdown">
                                        <label htmlFor="sort">Sort by:</label>
                                        <select
                                            id="sort"
                                            value={sortBy}
                                            onChange={(e) => setSortBy(e.target.value)}
                                            className="sort-select"
                                        >
                                            <option value="ranking">NIRF Ranking</option>
                                            <option value="cost-low">Cost: Low to High</option>
                                            <option value="cost-high">Cost: High to Low</option>
                                            <option value="placement">Placement Rate</option>
                                            <option value="salary">Median Salary</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {filteredUniversities.length > 0 ? (
                                <>
                                    <div className="results-grid">
                                        {isLoading ? (
                                            // Show skeleton cards during loading
                                            Array.from({ length: Math.min(ITEMS_PER_PAGE, 6) }).map((_, i) => (
                                                <SkeletonCard key={`skeleton-${i}`} />
                                            ))
                                        ) : (
                                            paginatedUniversities.map(uni => (
                                                <UniversityCard key={uni.id} university={uni} />
                                            ))
                                        )}
                                    </div>

                                    {/* Pagination Controls */}
                                    {totalPages > 1 && (
                                        <div className="pagination">
                                            <button
                                                className="pagination-btn"
                                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                                disabled={currentPage === 1}
                                            >
                                                ← Prev
                                            </button>

                                            <div className="pagination-numbers">
                                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                                    let pageNum;
                                                    if (totalPages <= 5) {
                                                        pageNum = i + 1;
                                                    } else if (currentPage <= 3) {
                                                        pageNum = i + 1;
                                                    } else if (currentPage >= totalPages - 2) {
                                                        pageNum = totalPages - 4 + i;
                                                    } else {
                                                        pageNum = currentPage - 2 + i;
                                                    }
                                                    return (
                                                        <button
                                                            key={pageNum}
                                                            className={`pagination-num ${currentPage === pageNum ? 'active' : ''}`}
                                                            onClick={() => setCurrentPage(pageNum)}
                                                        >
                                                            {pageNum}
                                                        </button>
                                                    );
                                                })}
                                            </div>

                                            <button
                                                className="pagination-btn"
                                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                                disabled={currentPage === totalPages}
                                            >
                                                Next →
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="no-results">
                                    <div className="no-results-icon"><Icon name="search" size={48} /></div>
                                    <h3>No universities found</h3>
                                    <p>Try adjusting your search or filters</p>
                                    <button className="btn btn-primary" onClick={clearFilters}>
                                        Clear filters
                                    </button>
                                </div>
                            )}
                        </main>
                    </div>
                </div>
            </div >
        </div >
    );
}
