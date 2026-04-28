import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { universities, formatCurrency } from '../data/universities';
import { Icon } from './Icon';
import './SearchAutocomplete.css';

export default function SearchAutocomplete({ variant = 'default', placeholder = 'Search universities...' }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef(null);
    const listRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (query.length >= 2) {
            const filtered = universities.filter(uni =>
                uni.name.toLowerCase().includes(query.toLowerCase()) ||
                uni.shortName.toLowerCase().includes(query.toLowerCase()) ||
                uni.city.toLowerCase().includes(query.toLowerCase()) ||
                uni.state.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 6);
            setResults(filtered);
            setIsOpen(true);
            setSelectedIndex(-1);
        } else {
            setResults([]);
            setIsOpen(false);
        }
    }, [query]);

    const handleKeyDown = (e) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev < results.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev => prev > 0 ? prev - 1 : prev);
                break;
            case 'Enter':
                e.preventDefault();
                if (selectedIndex >= 0 && results[selectedIndex]) {
                    navigate(`/university/${results[selectedIndex].id}`);
                    setIsOpen(false);
                    setQuery('');
                } else if (results.length > 0) {
                    navigate(`/university/${results[0].id}`);
                    setIsOpen(false);
                    setQuery('');
                }
                break;
            case 'Escape':
                setIsOpen(false);
                inputRef.current?.blur();
                break;
            default:
                break;
        }
    };

    const handleSelect = (uni) => {
        navigate(`/university/${uni.id}`);
        setIsOpen(false);
        setQuery('');
    };

    const handleBlur = (e) => {
        // Delay to allow click on results
        setTimeout(() => setIsOpen(false), 150);
    };

    return (
        <div className={`search-autocomplete ${variant}`}>
            <div className="search-input-wrapper">
                <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => query.length >= 2 && setIsOpen(true)}
                    onBlur={handleBlur}
                    placeholder={placeholder}
                    className="search-input"
                    autoComplete="off"
                />
                {query && (
                    <button
                        className="clear-btn"
                        onClick={() => { setQuery(''); inputRef.current?.focus(); }}
                        type="button"
                    >
                        <Icon name="xMark" size={14} />
                    </button>
                )}
            </div>

            {isOpen && results.length > 0 && (
                <ul className="search-results" ref={listRef}>
                    {results.map((uni, index) => (
                        <li
                            key={uni.id}
                            className={`search-result-item ${index === selectedIndex ? 'selected' : ''}`}
                            onClick={() => handleSelect(uni)}
                            onMouseEnter={() => setSelectedIndex(index)}
                        >
                            <img src={uni.image} alt="" className="result-image" />
                            <div className="result-info">
                                <span className="result-name">{uni.shortName}</span>
                                <span className="result-location">{uni.city}, {uni.state}</span>
                            </div>
                            <div className="result-stats">
                                <span className="result-stat">{formatCurrency(uni.stats.annualCost.value)}/yr</span>
                                <span className="result-stat">{uni.stats.placementRate.value}%</span>
                            </div>
                        </li>
                    ))}
                    <li className="search-result-footer">
                        <button
                            className="view-all-btn"
                            onClick={() => {
                                navigate(`/universities?q=${encodeURIComponent(query)}`);
                                setIsOpen(false);
                            }}
                        >
                            View all results →
                        </button>
                    </li>
                </ul>
            )}

            {isOpen && query.length >= 2 && results.length === 0 && (
                <div className="search-no-results">
                    <p>No universities found for "{query}"</p>
                    <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => navigate('/universities')}
                    >
                        Browse All Universities
                    </button>
                </div>
            )}
        </div>
    );
}
