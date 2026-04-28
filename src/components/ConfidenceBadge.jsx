import './ConfidenceBadge.css';

const tooltips = {
    'A': 'Verified from official sources. You can trust this.',
    'B': 'Strong evidence with minor gaps. Reliable.',
    'C': 'Partial verification. Use with caution.',
    'D': 'Limited sources. We show it anyway, because transparency matters.',
    'F': 'Unverified. We won\'t hide it — but neither should you rely on it.'
};

export default function ConfidenceBadge({ grade, size = 'md', showTooltip = true }) {
    // Fallback for invalid or missing grades
    const validGrades = ['A', 'B', 'C', 'D', 'F'];
    const displayGrade = validGrades.includes(grade) ? grade : 'N/A';
    const tooltipText = tooltips[grade] || 'Unknown confidence level';

    return (
        <div className={`confidence-badge-wrapper ${showTooltip ? 'has-tooltip' : ''}`}>
            <span
                className={`confidence-badge confidence-badge-${size}`}
                data-grade={displayGrade}
                aria-label={`Confidence score: ${displayGrade}`}
            >
                {displayGrade}
            </span>
            {showTooltip && (
                <div className="confidence-tooltip">
                    {tooltipText}
                </div>
            )}
        </div>
    );
}
