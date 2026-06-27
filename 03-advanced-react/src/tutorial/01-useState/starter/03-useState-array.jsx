import { useState } from 'react';
import {data} from '../../../data'

const UseStateArray = () => {

  const [peps, setpeps] = useState(data)
  console.log(peps)

  const removeOne = (obj1) => {
    let newpeps = peps.filter((obj)=> obj.id != obj1)
    setpeps(newpeps)
  }

  const clearAll = () => {
    setpeps([]);
  }
  return <div>
    {peps.map((obj1)=>{
      return(
        <div key={obj1.id}>
          <p>{obj1.id} : <span>{obj1.name}</span></p>
          <button onClick={() => removeOne(obj1.id)}>Remove</button>
        </div>
      )
    })}
    <button onClick={clearAll} className='btn' style={{margin : '2px'}}>Clear ALL</button>
  </div>;
};

export default UseStateArray;
