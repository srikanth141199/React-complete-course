import { useEffect, useState } from "react";
import Tour from "./Tour";
import Loading from "./Loading";
import Tours from "./Tours";

const url = 'https://course-api.com/react-tours-project';

const App = () => {

  const [load,setload] = useState(true)
  const [tours,settours] = useState([]);

  const removeTour = (id)=>{

    const newList = tours.filter((obj1) =>{return obj1.id != id})
    settours(newList);

  }

  const details = async ()=>{
    const data = await fetch(url)
    const res = await data.json()

    if(res[0] != undefined){
      setload(false)
      settours(res)

    }

  }

  useEffect(()=>{
    try {  
      details();

    } catch (error) {
      console.log(error);
    }
    
  },[])

  if(load){

    return(
      <main className="layout">
        <Loading/>
      </main>
    )
  }

  if(tours.length == 0 ){
    return(
      <div className="layout">
        <h3>No more tours to Display</h3>
        <button className="btn delete-btn" onClick={()=>details()}>Refresh</button>
      </div>
    )
  }

  
  return <div className="layout">
    <Tours tours = {tours} removeTour = {removeTour}/>
  </div>;
};
export default App;
