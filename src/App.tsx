import Products from "./components/Product";
import "./App.css";
import "./style.css";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  asyncDummyThunk,
  asyncFetchOnlineProducts,
} from "./redux/slice/onlineproducts";

function App() {
  const dispatcher = useDispatch();
  useEffect(() => {
    dispatcher(asyncFetchOnlineProducts({}));
    dispatcher(asyncDummyThunk({ id: 100 }));
  }, []);
  return (
    <>
      <section id="center">
        <Products />
      </section>
    </>
  );
}

export default App;
