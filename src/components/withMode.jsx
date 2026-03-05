import { useState } from "react";

function withMode(Component) {
  return function () {
    const [mode, setMode] = useState(false);

    const toggle = () => {
      setMode(!mode);
    };

    return <Component mode={mode} toggle={toggle} />;
  };
}

export default withMode;