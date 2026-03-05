function Like({ count, increase }) {
  return (
    <div>
      <h3>Likes: {count}</h3>
      <button onClick={increase}>Like </button>
    </div>
  );
}

export default Like;