import { useContext } from "react";
import { BillingContext } from "../context/BillingContext.tsx";

export default function Billing() {
  const { subTotal, grandTotal } = useContext(BillingContext);
  return (
    <div>
      <h2>Billing</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        <li className="billing_item">
          <p>Subtotal:</p>
          <p>{subTotal}</p>
        </li>
        <li className="billing_item">
          <p>CGST:</p>
          <p>9%</p>
        </li>
        <li className="billing_item">
          <p>SGST:</p>
          <p>9%</p>
        </li>
        <li className="billing_item">
          <h2>Total</h2>
          <h2>{grandTotal}</h2>
        </li>
      </ul>
    </div>
  );
}
