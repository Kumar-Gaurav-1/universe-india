import React from 'react';
import './RadarChart.css';

/**
 * RadarChart component for comparing universities across multiple metrics
 * Uses pure SVG for lightweight, dependency-free visualization
 */
export default function RadarChart({ universities, metrics }) {
    if (!universities || universities.length === 0) return null;

    const size = 300;
    const center = size / 2;
    const radius = 110;
    const levels = 5;
    const angleStep = (2 * Math.PI) / metrics.length;

    // Colors for each university
    const colors = [
        { fill: 'rgba(0, 122, 255, 0.2)', stroke: '#007aff' },
        { fill: 'rgba(52, 199, 89, 0.2)', stroke: '#34c759' },
        { fill: 'rgba(255, 149, 0, 0.2)', stroke: '#ff9500' },
        { fill: 'rgba(175, 82, 222, 0.2)', stroke: '#af52de' },
    ];

    // Calculate point coordinates on the radar
    const getPoint = (value, index) => {
        const angle = (index * angleStep) - Math.PI / 2;
        const r = (value / 100) * radius;
        return {
            x: center + r * Math.cos(angle),
            y: center + r * Math.sin(angle)
        };
    };

    // Get polygon points for a university
    const getPolygonPoints = (uni) => {
        return metrics.map((metric, i) => {
            const value = metric.getValue(uni);
            const normalized = metric.normalize(value);
            const point = getPoint(normalized, i);
            return `${point.x},${point.y}`;
        }).join(' ');
    };

    // Generate grid levels
    const gridLevels = [];
    for (let level = 1; level <= levels; level++) {
        const points = metrics.map((_, i) => {
            const point = getPoint((level / levels) * 100, i);
            return `${point.x},${point.y}`;
        }).join(' ');
        gridLevels.push(points);
    }

    // Generate axis lines
    const axisLines = metrics.map((_, i) => {
        const point = getPoint(100, i);
        return { x1: center, y1: center, x2: point.x, y2: point.y };
    });

    // Generate label positions
    const labelPositions = metrics.map((metric, i) => {
        const point = getPoint(120, i);
        return { ...point, label: metric.label };
    });

    return (
        <div className="radar-chart-container">
            <svg viewBox={`0 0 ${size} ${size}`} className="radar-chart">
                {/* Grid levels */}
                {gridLevels.map((points, i) => (
                    <polygon
                        key={`grid-${i}`}
                        points={points}
                        className="radar-grid"
                    />
                ))}

                {/* Axis lines */}
                {axisLines.map((line, i) => (
                    <line
                        key={`axis-${i}`}
                        {...line}
                        className="radar-axis"
                    />
                ))}

                {/* University polygons */}
                {universities.filter(Boolean).map((uni, i) => (
                    <polygon
                        key={uni.id}
                        points={getPolygonPoints(uni)}
                        fill={colors[i % colors.length].fill}
                        stroke={colors[i % colors.length].stroke}
                        strokeWidth="2"
                        className="radar-polygon"
                    />
                ))}

                {/* Data points */}
                {universities.filter(Boolean).map((uni, uniIndex) => (
                    metrics.map((metric, metricIndex) => {
                        const value = metric.getValue(uni);
                        const normalized = metric.normalize(value);
                        const point = getPoint(normalized, metricIndex);
                        return (
                            <circle
                                key={`point-${uni.id}-${metricIndex}`}
                                cx={point.x}
                                cy={point.y}
                                r="4"
                                fill={colors[uniIndex % colors.length].stroke}
                                className="radar-point"
                            />
                        );
                    })
                ))}
            </svg>

            {/* Labels outside SVG for better text handling */}
            <div className="radar-labels">
                {labelPositions.map((pos, i) => (
                    <div
                        key={i}
                        className="radar-label"
                        style={{
                            left: `${(pos.x / size) * 100}%`,
                            top: `${(pos.y / size) * 100}%`,
                        }}
                    >
                        {pos.label}
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="radar-legend">
                {universities.filter(Boolean).map((uni, i) => (
                    <div key={uni.id} className="radar-legend-item">
                        <span
                            className="radar-legend-dot"
                            style={{ background: colors[i % colors.length].stroke }}
                        />
                        <span className="radar-legend-label">{uni.shortName}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
