import './SkeletonCard.css';

export default function SkeletonCard() {
    return (
        <div className="skeleton-card" aria-hidden="true">
            <div className="skeleton-image skeleton-pulse"></div>
            <div className="skeleton-content">
                <div className="skeleton-title skeleton-pulse"></div>
                <div className="skeleton-subtitle skeleton-pulse"></div>
                <div className="skeleton-stats">
                    <div className="skeleton-stat skeleton-pulse"></div>
                    <div className="skeleton-stat skeleton-pulse"></div>
                    <div className="skeleton-stat skeleton-pulse"></div>
                </div>
            </div>
        </div>
    );
}
