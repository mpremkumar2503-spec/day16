function Mode({ mode, toggle }) {
  return (
    <div
      style={{
        backgroundColor: mode ? "black" : "white",
        color: mode ? "white" : "black",
        padding: "20px"
      }}
    >
      <h2>{mode ? "Dark Mode 🌙" : "Light Mode ☀️"}</h2>
      <button onClick={toggle}>Toggle Mode</button>
    </div>
  );
}

export default Mode;