import React from "react";

const Grid = ({ productdetails, Productdata }) => {
    const originalData = productdetails?.productdetails?.data || [];
    const formatNumber = (number) => {
        if (typeof number === "number") {
            return new Intl.NumberFormat('en-US').format(number);
        }
        return number;
    };

    const updatedData = originalData.map((item) => {
        if (item.label === "Notes Outstanding") {
            return {
                ...item,
                values: formatNumber(Productdata?.sharesOutstanding) || item.values,
            };
        }
        if (item.label === "Net Assets") {
            return {
                ...item,
                values:
                    Productdata?.aumUsd !== undefined
                        ? `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Productdata.aumUsd)}`
                        : item.values,
            };
        }
        if (item.label === "NAV") {
            return {
                ...item,
                values: `$${formatNumber(Productdata?.navUsd?.toFixed(0))}` || item.values,
            };
        }
        return item;
    });

    const rowsPerColumn = 4;

    const columns = Array.from(
        { length: Math.ceil(updatedData.length / rowsPerColumn) },
        (_, index) => updatedData.slice(index * rowsPerColumn, (index + 1) * rowsPerColumn)
    );

    return (
        <div className="grid-container-grid">
            {columns.map((column, colIndex) => (
                <div className="grid-column-grid" key={colIndex}>
                    {column.map((item, rowIndex) => (
                        <div className="grid-item-grid" key={rowIndex}>
                            <h6 className="label-grid">{item.label}</h6>
                            <p className="value-grid">{item.values}</p>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default Grid;
