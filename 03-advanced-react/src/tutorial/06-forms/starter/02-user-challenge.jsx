import { useState } from 'react';
import {data} from '../../../data';
const UserChallenge = () => {

  const [name,setName] = useState('');

  const [people,setPeople] = useState(data);
  console.log('data is : ',data);
  const handlerSubmit =(e)=>{
    e.preventDefault();
    if(!name)return;
    let newName = {id:people.length+1 , name}
    const newPep = [...people,newName]
    setPeople(newPep)
    setName('');
  }

  return (
    <div>
      <form className='form' onSubmit={handlerSubmit}>
        <h4>Add User</h4>
        <div className='form-row'>
          <label htmlFor='name' className='form-label'>
            name
          </label>
          <input type='text' className='form-input' id='name' value={name} onChange={(e)=>setName(e.target.value)} />
        </div>

        <button type='submit' className='btn btn-block'>
          submit
        </button>
      </form>
      <div className="name-display">
        {people.map((obj)=>{
          return(
            <h4>{obj.name}</h4>
          )
        })}
      </div>
      
    </div>
  );
};
export default UserChallenge;
