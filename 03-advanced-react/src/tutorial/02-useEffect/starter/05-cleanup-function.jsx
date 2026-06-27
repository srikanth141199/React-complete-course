import { useEffect, useState } from "react";

const CleanupFunction = () => {

  var [text,settext] = useState(false)
  return <div>
    <button className="btn" onClick={()=>settext(!text)}>toggle</button><br/>
    {text && <Secondcomp/>}
  </div>;
};

const Secondcomp = ()=>{
  useEffect(()=>{
    // console.log('this is inside 2nd Comp')

    const time = setInterval(()=>{
      console.log('this is inside 2nd Comp');
    },1000)

    return ()=> clearInterval(time)
  },[])

  return <h4>This is 2nd Comp</h4>
}
export default CleanupFunction;
