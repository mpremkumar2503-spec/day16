import { useState } from "react";

function Toggle() {
  const [status, setStatus] = useState(false);

  return (
    <button onClick={() => setStatus(!status)}>
      {status ? "ON" : "OFF"}
    </button>
  );
}

export default Toggle;