import { useState } from "react";

function Password() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <input type={show ? "text" : "password"} placeholder="Enter password" />

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default Password;