import { useEffect, useState } from "react";
import ProductDetails from "../child/productdetails";
import BillingDetails from "../child/billingdetails";

function PriceChecker() {
  const [billingData, setBillingData] = useState(null);

  useEffect(() => {
    document.title = "Price Checker";
  }, []);

  const handleCalculate = (data) => {
    setBillingData(data);
  };

  const handleReset = () => {
    setBillingData(null);
  };

  return (
    <div className="container">
      <div className="grid">
        <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
        <BillingDetails data={billingData} />
      </div>
    </div>
  );
}

export default PriceChecker;
