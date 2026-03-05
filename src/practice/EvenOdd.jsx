import { useState } from "react";

function EvenOdd() {
  const [num] = useState(10);

  return (
    <div>
      <h3>{num} is {num % 2 === 0 ? "Even" : "Odd"}</h3>
    </div>
  );
}

export default EvenOdd;