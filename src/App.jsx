import withCounter from "./components/withCounter";
import withMode from "./components/withMode";

import Like from "./pages/Like";
import Dislike from "./pages/Dislike";
import Mode from "./pages/Mode";

import EvenOdd from "./practice/EvenOdd";
import Toggle from "./practice/Toggle";
import Password from "./practice/Password";
import Result from "./practice/Result";
import Counter from "./practice/Counter";

const LikeCounter = withCounter(Like);
const DislikeCounter = withCounter(Dislike);
const ModeComponent = withMode(Mode);

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Practice Tasks</h1>

      <LikeCounter />
      <DislikeCounter />

      <hr />

      <ModeComponent />

      <hr />

      <EvenOdd />
      <Toggle />
      <Password />
      <Result />
      <Counter />
    </div>
  );
}

export default App;