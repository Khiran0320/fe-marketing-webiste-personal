import React from "react";

const Grid = ({ productdetails, Productdata }) => {
    // Extract original data
    const originalData = productdetails?.productdetails?.data || [];

    // Check for "Notes Outstanding" and "Net Assets" and update their values
    const updatedData = originalData.map((item) => {
        if (item.label === "Notes Outstanding") {
            return { ...item, values: Productdata?.fundData?.[0]?.sharesOutstanding || item.values };
        }
        if (item.label === "Net Assets") {
            return { ...item, values: `€${Productdata?.fundData?.[0]?.aumEur}` || item.values };
        }
        if (item.label === "NAV") {
            return { ...item, values: `€${Productdata?.fundData?.[0]?.navEur}` || item.values };
        }
        return item;
    });

    // Determine the number of rows per column
    const rowsPerColumn = 4;

    // Split the updated data into columns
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
