import ProductListItem from "./ProductListingItem";
import Billing from "./Billing";
import BillingContextProvider from "../context/BillingContext.tsx";
import Cart from "./Cart.tsx";
import { useSelector } from "react-redux";
import type { RootReducer } from "../utils/interfaces.ts";

export default function Products() {
  // const { products = [] } = useContext(ProductContext);
  const { product_list } = useSelector((store: RootReducer) => store.products);
  const { cart_list } = useSelector((store: RootReducer) => store.cart);

  console.log("Products => Rendering");

  return (
    <div className="products_page">
      <div className="header">
        <p>HealthyMe</p>
      </div>
      <div className="products_section">
        {product_list.map((product) => (
          <ProductListItem
            key={`${product.title}`}
            product={product}
            isAddedToCart={
              cart_list.find((p) => p.id === product.id) ? true : false
            }
            cartQuantity={cart_list.find((p) => p.id === product.id)?.quantity}
          />
        ))}
      </div>
      <div className="billing_section">
        <BillingContextProvider>
          <Billing />
        </BillingContextProvider>
      </div>
      <Cart />
    </div>
  );
}
