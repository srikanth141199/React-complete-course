import { useState } from 'react';

const ShortCircuitOverview = () => {

  const [state1,setstate1] = useState('');
  const [state2,setstate2] = useState('Sri');

  return (
    <div>
      <h4>statement : {state1 || 'King'}</h4>
      <h4>statement : {state1 && 'King'}</h4>
      <h4>statement : {state2 || 'King'}</h4>
      <h4>statement : {state2 && 'King'}</h4>
    </div>
  );
};
export default ShortCircuitOverview;
