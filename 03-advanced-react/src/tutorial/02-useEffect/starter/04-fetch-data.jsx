import { useEffect } from "react";
import { useState } from "react";

const url = 'https://api.github.com/users';

const FetchData = () => {

  const [users, setusers] = useState([]);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const result = await fetch(url);
        const data = await result.json();
        setusers(data);
      }
      catch (error) {
        console.log(error);
      }
    }
    fetchdata();
  }, [])
  return (
    <section style={{ justifyContent: 'center'}}>
      <h3>Github Users</h3>
      <ul style={{display: "grid", gridTemplateColumns : 'repeat(auto-fit, minmax(300px, 1fr)'}}>
        {users.map((user) => {
          return (
            <li key={user.id} style={{ backgroundColor: "whitesmoke", margin: '10px', maxWidth: '250px', display: 'flex', padding: '1rem 2rem' }}>
              <img style={{ width: '50px', borderRadius: '50%' , height:'50px',marginRight : '1rem' }} src={user.avatar_url} alt={user.login} />
              <div style={{ display: 'grid' }}>
                <h5 style={{marginBottom : '0'}}>{user.login}</h5>
                <a href={user.url} style={{ color: "blue" }}>Profile!</a>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  );
};
export default FetchData;
