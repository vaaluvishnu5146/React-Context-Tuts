import { useContext } from "react";
import ProductListItem from "./ProductListingItem";
import Billing from "./Billing";
import { ProductContext } from "../context/ProductContext.tsx";
import { CartContext } from "../context/CartContext.tsx";
import BillingContextProvider from "../context/BillingContext.tsx";
import DummyText from "./DummyText.tsx";
import Cart from "./Cart.tsx";

export default function Products() {
  const { products = [] } = useContext(ProductContext);
  const {
    cart = [],
    addToCart,
    incrementQuantity,
    decrementQuantity,
    message,
    cartCount,
  } = useContext(CartContext);

  console.log("Products => Rendering");

  return (
    <div className="products_page">
      <div className="header">
        <p>HealthyMe</p>
      </div>
      <div className="products_section">
        {products.map((product) => (
          <ProductListItem
            key={`${product.title}`}
            product={product}
            addToCart={addToCart}
            isAddedToCart={cart.find((p) => p.id === product.id) ? true : false}
            cartQuantity={cart.find((p) => p.id === product.id)?.quantity}
            incrementQuantity={incrementQuantity}
            decrementQuantity={decrementQuantity}
          />
        ))}
      </div>
      <div className="billing_section">
        <BillingContextProvider>
          <Billing />
        </BillingContextProvider>
      </div>
      <DummyText message={message.current} />
      <Cart count={cartCount} />
    </div>
  );
}
