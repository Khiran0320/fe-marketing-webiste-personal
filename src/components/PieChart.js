import React from "react";

const PieChart = ({ data }) => {
    const values = data.map(item => item.value);
    const labels = data.map(item => item.label);
    const colors = data.map(item => item.color);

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

    // Function to calculate label positions
    const getLabelPosition = (percentage, index) => {
        const totalPercentage = percentages.slice(0, index).reduce((acc, p) => acc + p, 0) + percentage / 2;
        const angle = (totalPercentage / 100) * 360;
        const radius = 156; // Increased radius for label positioning
        const x = radius * Math.cos((angle - 90) * (Math.PI / 180));
        const y = radius * Math.sin((angle - 90) * (Math.PI / 180));
        return { x, y };
    };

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
                {values.map((value, index) => {
                    const { x, y } = getLabelPosition(percentages[index], index);
                    return (
                        <div
                            key={index}
                            className="label-item"
                            style={{
                                transform: `translate(${x}px, ${y}px)`
                            }}
                        >
                            {labels[index] || ""} {percentages[index].toFixed(2)}%
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PieChart;

