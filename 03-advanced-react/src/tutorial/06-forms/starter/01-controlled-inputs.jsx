import { useState } from "react";

const ControlledInputs = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
 const handleSubmit = (evt)=>{
  evt.preventDefault();
 }

  return <form className="form" onSubmit={handleSubmit}>
    <h4>Controlled Inputs</h4>
    <div className="form-row">
      <label htmlFor="name" className="form-label">Name</label>
      <input type="text" id="name" className="form-input" value={name} onChange={(evt)=>setName(evt.target.value)}/>
    </div>
    <div className="form-row">
      <label htmlFor="email" className="form-label">email</label>
      <input type="email" id="email" className="form-input" alue={email} onChange={(evt)=>setEmail(evt.target.value)}/>
    </div>
    <button className="btn btn-block" type="submit">Submit</button>
  </form>;
};
export default ControlledInputs;
