import { useState, createContext, type ReactNode } from "react";
import type { Product } from "../types/interfaces";

interface ProductContextI {
  products: Array<Product>;
}

export default function ProductContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [products] = useState<Array<Product>>([
    {
      id: 1,
      title: "Tea",
      price: 20,
      image:
        "https://png.pngtree.com/png-vector/20250830/ourmid/pngtree-indian-chai-in-clay-cup-png-image_17336367.webp",
    },
    {
      id: 2,
      title: "Coffee",
      price: 25,
      image:
        "https://as1.ftcdn.net/jpg/14/68/54/06/1000_F_1468540698_BAzz58Bir0HI90DJRvZ9MGngPbEaHiU4.jpg",
    },
    {
      id: 3,
      title: "Milk",
      price: 15,
      image:
        "https://img.freepik.com/premium-photo/cup-milk-is-saucer-with-saucer-saucer_999340-57160.jpg",
    },
    {
      id: 4,
      title: "Idli",
      price: 40,
      image:
        "https://img.freepik.com/premium-photo/cup-milk-is-saucer-with-saucer-saucer_999340-57160.jpg",
    },
    {
      id: 5,
      title: "Kara bath",
      price: 35,
      image:
        "https://img.freepik.com/premium-photo/cup-milk-is-saucer-with-saucer-saucer_999340-57160.jpg",
    },
    {
      id: 6,
      title: "Plain dosa",
      price: 35,
      image:
        "https://img.freepik.com/premium-photo/cup-milk-is-saucer-with-saucer-saucer_999340-57160.jpg",
    },
  ]);
  return (
    <ProductContext.Provider
      value={{
        products,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export const ProductContext = createContext<ProductContextI | null>(null);
