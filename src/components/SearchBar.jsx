import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

export default function SearchBar({ variant = 'hero' }) {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/universities?q=${encodeURIComponent(query)}`);
        }
    };

    const popularSearches = ['IIT Delhi', 'BITS Pilani', 'NIT Trichy', 'AIIMS'];

    return (
        <div className={`search-container search-${variant}`}>
            <form onSubmit={handleSubmit} className="search-form">
                <div className="search-wrapper">
                    <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        className="input search-input"
                        placeholder="Search universities, programs, cities..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
            </form>

            {variant === 'hero' && (
                <div className="popular-searches">
                    <span className="popular-label">Popular:</span>
                    {popularSearches.map((term) => (
                        <button
                            key={term}
                            className="popular-term"
                            onClick={() => navigate(`/universities?q=${encodeURIComponent(term)}`)}
                        >
                            {term}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
