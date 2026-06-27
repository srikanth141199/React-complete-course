import { useState } from "react";

const ToggleChallenge = () => {

  var [text, settext] = useState(false);

  return <div>
    <button className="btn" onClick={() => settext(!text)}>Click to Toggle</button>
    {text && <Toggle />}

  </div>;
};

const Toggle = () => {
  return (
    <div>
      <h2>Hello!</h2>
    </div>
  )
}

export default ToggleChallenge;
