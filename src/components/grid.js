import React from "react";

const Grid = ({ productdetails }) => {
    console.log()
    
    const rowsPerColumn = 4;
    const columns = Array.from(
        { length: Math.ceil(productdetails.productdetails?.data?.length / rowsPerColumn) },
        (_, index) => productdetails.productdetails?.data?.slice(index * rowsPerColumn, (index + 1) * rowsPerColumn)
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
