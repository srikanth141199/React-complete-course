import { useState } from "react";

const UserChallenge = () => {

  var [user, setuser] = useState(null)

  const login = () => {
    setuser({ name: 'King' });
  }

  const logout = () => {
    setuser(null);
  }

  console.log(user)
  return <div>
    {user ?
      <div>
        <h4>Hello!! There {user.name}</h4>
        <button className="btn" onClick={logout}>Logout</button>
      </div> :
      <div>
        <h4>Please Login</h4>
        <button className="btn" onClick={login}>LogIn</button>
      </div>}
  </div>;
};

export default UserChallenge;
