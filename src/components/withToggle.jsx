import { useState } from "react";

function withToggle(Component) {
  return function () {
    const [show, setShow] = useState(false);

    const toggle = () => setShow(!show);

    return <Component show={show} toggle={toggle} />;
  };
}

export default withToggle;