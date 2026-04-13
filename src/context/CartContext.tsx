import React, {
  useState,
  useMemo,
  useCallback,
  createContext,
  type ReactNode,
  useRef,
} from "react";
import type { CartItem, Product } from "../types/interfaces";

interface CartContextI {
  cart: Array<CartItem>;
  cartCount: number;
  addToCart: (product: Product) => void;
  incrementQuantity: (id: number) => void;
  decrementQuantity: (id: number) => void;
  message: React.RefObject<string>;
}

export default function CartContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const message = useRef("Hello");
  const [cart, setCart] = useState<Array<CartItem>>([]);

  const cartCount = useMemo(() => getCartTotalCount(cart), [cart]);

  const addToCart = useCallback(
    (product: Product) => {
      setCart([...cart, { ...product, quantity: 1 }]);
    },
    [cart]
  );

  const incrementQuantity = useCallback(
    (id: number) => {
      console.log(id);
      let cartCopy: Array<CartItem> = [...cart];
      cartCopy = cartCopy.map((e) => {
        if (e.id === id) {
          return { ...e, quantity: e.quantity + 1 };
        }
        return e;
      });
      setCart(cartCopy);
    },
    [cart]
  );

  const decrementQuantity = useCallback(
    (id: number) => {
      let cartCopy: Array<CartItem> = [...cart];
      cartCopy = cartCopy.map((e) => {
        if (e.id === id) {
          return { ...e, quantity: e.quantity - 1 };
        }
        return e;
      });
      setCart(cartCopy);
    },
    [cart]
  );

  const providerData = useMemo(() => {
    return {
      cart,
      cartCount,
      addToCart,
      incrementQuantity,
      decrementQuantity,
      message,
    };
  }, [
    cart,
    cartCount,
    addToCart,
    incrementQuantity,
    decrementQuantity,
    message,
  ]);

  function getCartTotalCount(cart) {
    return cart.length;
  }

  return (
    <CartContext.Provider value={providerData}>{children}</CartContext.Provider>
  );
}

export const CartContext = createContext<CartContextI | null>(null);
