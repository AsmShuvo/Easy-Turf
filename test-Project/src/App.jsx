import React, { useState } from "react";
import "./App.css";
import Test from "./pages/Test";

const App = () => {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <div>{count}</div>
      <Test count={count} setCount={setCount} handleClick={handleClick} />
      <h1>App ends here</h1>
    </div>
  );
};

export default App;
