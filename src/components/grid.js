import React from "react";

const Grid = ({ productdetails, Productdata }) => {
    // Extracting values and label
    let values = Productdata?.fundData[0]?.sharesOutstanding;
    let label = "Notes Outstanding";

    // Preparing the product details data
    const originalData = productdetails.productdetails?.data || [];

    // Removing the first item and adding the new item at the fourth position
    const updatedData = [...originalData.slice(1)]; // Removing the first item
    updatedData.splice(1, 0, { label, values }); // Inserting new item at index 3 (fourth position)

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
                            <div className="label-grid">{item.label}</div>
                            <div className="value-grid">{item.values}</div>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default Grid;
