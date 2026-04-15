import { useDispatch } from "react-redux";
import {
  addToCart,
  decrementQuantity,
  incrementQuantity,
} from "../redux/slice/cart.ts";
import type { Product } from "../types/interfaces.ts";

interface ProductListItemProps {
  product: Product;
  isAddedToCart: boolean;
  cartQuantity: number | undefined;
}

export default function ProductListItem({
  product,
  isAddedToCart,
  cartQuantity,
}: ProductListItemProps) {
  const dispatch = useDispatch();
  return (
    <div className="product_list_item" id={`${product.id}`}>
      <img className="product_image" src={product.image} />
      <div className="product_details">
        <h3>{product.title}</h3>
        <p>{product.price}</p>
        {!isAddedToCart ? (
          <button onClick={() => dispatch(addToCart({ product }))}>
            Add To Cart
          </button>
        ) : (
          <div className="quantity_controller">
            <button
              onClick={() => dispatch(decrementQuantity({ id: product.id }))}
            >
              -
            </button>
            <p>{cartQuantity || 0}</p>
            <button
              onClick={() => dispatch(incrementQuantity({ id: product.id }))}
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
