import { useState, createContext, type ReactNode, useEffect } from "react";
import { useSelector } from "react-redux";

interface BillingContextI {
  subTotal: number;
  grandTotal: number;
}

export default function BillingContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const cart = useSelector((store) => store.cart.cart_list);
  const [subTotal, setSubTotal] = useState<number>(0);
  const [grandTotal, setGrandTotal] = useState<number>(0);

  useEffect(() => {
    let subTotal = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    setSubTotal(subTotal);
    setGrandTotal(subTotal + subTotal * 0.18);
  }, [cart]);

  return (
    <BillingContext.Provider
      value={{
        subTotal,
        grandTotal,
      }}
    >
      {children}
    </BillingContext.Provider>
  );
}

export const BillingContext = createContext<BillingContextI | null>(null);
