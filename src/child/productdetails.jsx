import { useState } from "react";

function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");

  const handleCalculate = () => {
    if (productName && quantity && unitPrice) {
      onCalculate({
        productName,
        quantity: parseInt(quantity),
        unitPrice: parseFloat(unitPrice),
        total: parseInt(quantity) * parseFloat(unitPrice),
      });
    }
  };

  const handleReset = () => {
    setProductName("");
    setQuantity("");
    setUnitPrice("");
    onReset();
  };

  return (
    <div className="card">
      <h3>Product Details</h3>
      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Enter product name"
        />
      </div>
      <div className="form-group">
        <label>Quantity</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter quantity"
          min="1"
        />
      </div>
      <div className="form-group">
        <label>Unit Price</label>
        <input
          type="number"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          placeholder="Enter unit price"
          min="0"
          step="0.01"
        />
      </div>
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexDirection: 'column', alignItems: 'center' }}>
        <button className="btn-primary" onClick={handleCalculate} style={{ width: '100%', maxWidth: '300px' }}>Calculate Total</button>
        <button className="btn-reset" onClick={handleReset} style={{ width: '100%', maxWidth: '300px' }}>Reset Form</button>
      </div>
    </div>
  );
}

export default ProductDetails;
