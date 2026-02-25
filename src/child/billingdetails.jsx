function BillingDetails({ data }) {
  if (!data) return null;

  return (
    <div className="card">
      <h3>Billing Details</h3>
      <div style={{ borderTop: '2px solid #e9d5ff', paddingTop: '0' }}>
        <div className="billing-row">
          <span className="billing-label">Product Name</span>
          <span className="billing-value">{data.productName}</span>
        </div>
        <div className="billing-row">
          <span className="billing-label">Quantity</span>
          <span className="billing-value">{data.quantity} units</span>
        </div>
        <div className="billing-row">
          <span className="billing-label">Unit Price</span>
          <span className="billing-value">₱{data.unitPrice.toFixed(2)}</span>
        </div>
        <div className="billing-row">
          <span className="billing-label">Total Price</span>
          <span className="billing-value">₱{data.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export default BillingDetails;
