import { useState } from "react";

function Result() {
  const [marks] = useState(50);

  return (
    <h3>
      {marks >= 40 ? "Pass" : "Fail"}
    </h3>
  );
}

export default Result;