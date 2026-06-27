import { useState } from "react";

const UseStateGotcha = () => {

  const [count, setcount] = useState(0);

  const Increment = () => {
    setcount((currentstate)=>{
      return currentstate+1;
    });
    console.log(count);
  }


  return (
    <div>
      <h2>Count : {count}</h2>
      <button className="btn" onClick={Increment}>Click Me!</button>
    </div>
  );
};

export default UseStateGotcha;
