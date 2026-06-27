import { useState } from 'react';

const UseStateObject = () => {

  const person1 = {
    name : 'Srikanth',
    age : '23',
    Enjoy : 'watching Anime'
  }

  const [person,setperson] = useState(person1)
  const person2 ={
    name : 'Ajay',
    age : '25',
    Enjoy : 'Playing video Games'
  }

  const [button,setbutton] = useState('Show Ajay')

  const details = () =>{
    if(button == 'Show Ajay'){
      setbutton('Show Srikanth')
      setperson(person2)
    }
    else{
      setbutton('Show Ajay')
      setperson(person1)
    }
  }
  return (
    <div>
      <h2>Name : {person.name}</h2>
      <h2>Age : {person.age}</h2>
      <h2>Enjoy : {person.Enjoy}</h2>
      <button className='btn' onClick={details}>{button}</button>
    </div>
  );
};

export default UseStateObject;
