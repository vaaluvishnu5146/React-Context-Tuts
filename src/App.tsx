import CartContextProvider from "./context/CartContext";
import Products from "./components/Product";
import Cart from "./components/Cart";
import "./App.css";
import "./style.css";

function App() {
  return (
    <>
      <section id="center">
        <CartContextProvider>
          <Products />
        </CartContextProvider>
      </section>
    </>
  );
}

export default App;
