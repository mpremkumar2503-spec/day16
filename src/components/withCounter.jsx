import { useState } from "react";

function withCounter(WrappedComponent) {
  return function () {
    const [count, setCount] = useState(0);

    const increase = () => {
      setCount(count + 1);
    };

    return <WrappedComponent count={count} increase={increase} />;
  };
}

export default withCounter;