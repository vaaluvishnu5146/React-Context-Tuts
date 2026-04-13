import { useContext } from "react";
import { CounterContext } from "./context/CounterContext";

export default function BigNumberText() {
  const { count } = useContext(CounterContext);
  return <h1>{count}</h1>;
}
