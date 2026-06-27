import { Person } from './Person';
import { people } from '../../../data';

import React, { useState } from 'react'

const List = () => {

    const [peps,setpeps] = useState(people);
  return (
    <Person   peps={peps}  />
  )
}

export default List