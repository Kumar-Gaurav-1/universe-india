import { Link } from 'react-router-dom';
import { formatCurrency } from '../data/universities';
import { useUserShortlist } from '../hooks/useUserShortlist';
import './UniversityCard.css';

export default function UniversityCard({ university, showShortlist = true }) {
    const { isShortlisted, toggleShortlist } = useUserShortlist();

    const {
        id,
        shortName,
        city,
        state,
        established,
        image,
        rankings,
        stats,
        programs
    } = university;

    const handleToggleShortlist = (e) => {
        e.preventDefault(); // Prevent navigation
        e.stopPropagation();
        toggleShortlist(id);
    };

    return (
        <Link to={`/university/${id}`} className="university-card">
            <div className="card-image-wrapper">
                <img
                    src={image}
                    alt={shortName}
                    className="card-image"
                    loading="lazy"
                />
                {rankings.nirf && (
                    <span className="card-rank">#{rankings.nirf} NIRF</span>
                )}
                {showShortlist && (
                    <button
                        className={`card-shortlist ${isShortlisted(id) ? 'active' : ''}`}
                        onClick={handleToggleShortlist}
                        aria-label={isShortlisted(id) ? 'Remove from shortlist' : 'Add to shortlist'}
                    >
                        {isShortlisted(id) ? '♥' : '♡'}
                    </button>
                )}
            </div>

            <div className="card-body">
                <h3 className="card-title">{shortName}</h3>
                <p className="card-location">{city}, {state} • Estd. {established}</p>

                <div className="card-stats">
                    <div className="card-stat">
                        <span className="stat-value">{formatCurrency(stats.annualCost.value)}</span>
                        <span className="stat-label">/year</span>
                        <span className="confidence-dot" data-grade={stats.annualCost.confidence}></span>
                    </div>
                    <div className="card-stat">
                        <span className="stat-value">{stats.placementRate.value}%</span>
                        <span className="stat-label">placed</span>
                        <span className="confidence-dot" data-grade={stats.placementRate.confidence}></span>
                    </div>
                    <div className="card-stat">
                        <span className="stat-value">{formatCurrency(stats.medianCTC.value)}</span>
                        <span className="stat-label">median</span>
                        <span className="confidence-dot" data-grade={stats.medianCTC.confidence}></span>
                    </div>
                </div>

                <div className="card-programs">
                    {programs.slice(0, 3).map((program, i) => (
                        <span key={i} className="card-program-pill">{program}</span>
                    ))}
                </div>

                <span className="card-arrow">→</span>
            </div>
        </Link>
    );
}
