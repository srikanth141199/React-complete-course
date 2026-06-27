import { useEffect, useState } from 'react';
const url = 'https://api.github.com/users/QuincyLarson';

const MultipleReturnsFetchData = () => {

  const [isLoading, setisLoading] = useState(true);
  const [isError, setError] = useState(false);
  const [user, setuser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if(!response.ok){
          setError(true)
          setisLoading(false)
          return
        }
        const results = await response.json()
        console.log(results);
        setuser(results)
      }
      catch (error) {
        setError(true)
      }
      setisLoading(false)
    }
    fetchData()
  }, [])

  if(isLoading){
    return <h2>App is Loading...</h2>
  }
  if (isError) {
    return <h2>Error in Loading....</h2>
  }
  const {name , avatar_url,bio, company} = user;
  return (

    <div>
      <h3>{name}</h3>
      <img src={avatar_url} alt={name} />
      <h4>works at {company}</h4>
      <p>{bio}</p>
    </div>
  );
};
export default MultipleReturnsFetchData;
