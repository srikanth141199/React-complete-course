import { useState } from "react";

const UseStateBasics = () => {

  const [count, setcount] = useState(11);

  const HandeCount = () => {
    setcount(count + 1);
  }

  return <div>
    <h2>Count : {count}</h2>
    <button type="button" onClick={HandeCount} className="btn">Increase</button>
  </div>;
};

export default UseStateBasics;
