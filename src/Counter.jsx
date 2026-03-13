import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "./feature/counterSlice";

const Counter = () => {
  const counts = useSelector((state) => state.counter.count);
  console.log(counts);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>C{counts}</h2>
      <button onClick={() => dispatch(increment())}>INCR</button>
      <button onClick={() => dispatch(decrement())}>DEC</button>
    </div>
  );
};

export default Counter;
