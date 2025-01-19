import React from "react";

const Grid = ({ productdetails, Productdata }) => {
    let valueCoinEnlightment = Productdata?.fundData[0]?.totalEntitlementPerShareAda;
    let labelCoinEnlightment = "Coin Enlightment";

    let values = Productdata?.fundData[0]?.sharesOutstanding;
    let label = "Notes Outstanding";

    const originalData = productdetails.productdetails?.data || [];

    // Create the new item for Coin Enlightment
    const coinEnlightmentItem = { label: labelCoinEnlightment, values: valueCoinEnlightment };

    // Add new items to updatedData array
    const updatedData = [...originalData.slice(1)]; // Removing the first item
    updatedData.splice(1, 0, { label, values }); // Inserting "Notes Outstanding" at index 1
    updatedData.splice(4, 0, coinEnlightmentItem); // Inserting "Coin Enlightment" at index 1 (after "Notes Outstanding")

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
