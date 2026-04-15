import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, type CounterType } from "../redux/slice/counter";

export default function Counter() {
  const { value }: CounterType = useSelector((state) => state.counter);
  const dispatch = useDispatch();
  return (
    <div>
      <button onClick={() => dispatch(decrement({}))}>-</button>
      <h1>{value}</h1>
      <button onClick={() => dispatch(increment({}))}>+</button>
    </div>
  );
}
