import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
function Login() {
  const location = useLocation();

  const [logindata, setLogindata] = useState({
    username: "",
    password: ""
  });
  const navigate = useNavigate();
  function handlechange(e) {
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }
  const formsubmit = (e) => {
    e.preventDefault();
    const registerdata=location.state;
    console.log("Login data", logindata);
    console.log("Register data", registerdata);

    if (registerdata && logindata.username === registerdata.name && logindata.password === registerdata.password) {
      console.log("Login success");
      navigate("/dashboard", {
        state: logindata
      });
    } else {
      console.log("Invalid credentials");
    }
  };
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>TIMELOCK</h1>
        <p>Secure file sharing with controlled access</p>
         <form onSubmit={formsubmit} >
          <input type="name" placeholder="Enter your name" name="username" value={logindata.username} onChange={handlechange} required />
          <input type="password" placeholder="Enter password" name="password" value={logindata.password} onChange={handlechange} required/>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
export default Login;
