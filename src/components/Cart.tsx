import React from "react";
import { useSelector } from "react-redux";

function Cart() {
  const count = useSelector((store) => store.cart.cart_count);

  console.log("Cart count", count);

  return (
    <div className="cart_btn">
      <i className="fa-solid fa-cart-arrow-down"></i>
      <div className="count_bubble">{count}</div>
    </div>
  );
}

export default React.memo(Cart);
