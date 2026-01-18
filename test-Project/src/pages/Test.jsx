import React from "react";

function Test({ setCount, count, handleClick }) {
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Test Button</button>
    </div>
  );
}

export default Test;
