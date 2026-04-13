import React from "react";

function Cart({ count = 0 }: { count: number }) {
  console.log("Cart count component", count);

  return (
    <div className="cart_btn">
      <i className="fa-solid fa-cart-arrow-down"></i>
      <div className="count_bubble">{count}</div>
    </div>
  );
}

export default React.memo(Cart);
