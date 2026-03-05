function Dislike({ count, increase }) {
  return (
    <div>
      <h2>Dislike Count: {count}</h2>
      <button onClick={increase}>Dislike </button>
    </div>
  );
}

export default Dislike;