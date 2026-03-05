import { useState } from "react";

function Counter() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Type something"
        onChange={(e) => setText(e.target.value)}
      />

      <p>Characters: {text.length}</p>
    </div>
  );
}

export default Counter;