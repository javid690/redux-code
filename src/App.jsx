import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "./feature/counterSlice";
import Counter from "./Counter";
import Authintication from "./Component/Authintication";
import UserData from "./Component/UserData";

function App() {
  const counts = useSelector((state) => state.counter.count);
  console.log(counts);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>{counts}</h2>
      <button onClick={() => dispatch(increment())}>INCR</button>
      <button onClick={() => dispatch(decrement())}>DEC</button>
      <Counter />
      <Authintication />
      <UserData />
    </div>
  );
}

export default App;
