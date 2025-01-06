import React from "react";

const PieChart = ({ values, labels, colors }) => {
    // Calculate total sum of values
    const total = values.reduce((acc, value) => acc + value, 0);

    // Calculate percentages
    const percentages = values.map((value) => (value / total) * 100);

    // Create gradient using custom colors
    const createGradient = (percentages, colors) => {
        let cumulativePercentage = 0;
        return percentages
            .map((percentage, index) => {
                const color = colors[index] || `hsl(${(index * 360) / percentages.length}, 100%, 50%)`;
                cumulativePercentage += percentage;
                return `${color} ${cumulativePercentage - percentage}% ${cumulativePercentage}%`;
            })
            .join(", ");
    };

    // Generate the gradient
    const gradient = createGradient(percentages, colors);

    // Calculate label positions
    const labelPositions = percentages.map((_, index) => {
        const angle = (360 / percentages.length) * index + (360 / percentages.length) / 2;
        return angle;
    });

    return (
        <div className="donut-chart-container">
            <div
                className="donut-chart"
                style={{
                    background: `conic-gradient(${gradient})`,
                }}
            >
                <div className="center-circle"></div>
            </div>
            <div className="labels">
                {values.map((value, index) => (
                    <div
                        key={index}
                        className="label-item"
                        style={{
                            transform: `rotate(${labelPositions[index]}deg) translateX(146px) rotate(-${labelPositions[index]}deg)`,
                        }}
                    >
                        {/* Display custom label or percentage */}
                        {labels && labels[index]
                            ? `${labels[index]} ${percentages[index].toFixed(2)}%`
                            : `${percentages[index].toFixed(2)}%`}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PieChart;
