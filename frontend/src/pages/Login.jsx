import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import{email} from "zod";
import API from "../components/api";
function Login() {
  const location = useLocation();
  const [logindata, setLogindata] = useState({
    email: "",
    password: ""
  });
  const navigate = useNavigate();
  function handlechange(e) {
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }
  const formsubmit = async(e) => {
    e.preventDefault();
    try{
      const response=await API.post("/api/user/login",logindata)
      if(response.data.success=== true){
      alert("Login successful");
      navigate("/dashboard",{
        state:response.data.message
      })
    }
  }
  catch(error){
    console.log(error)
   }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>TIMELOCK</h1>
        <p>Secure file sharing with controlled access</p>
         <form onSubmit={formsubmit} >
          <input type="email" placeholder="Enter your email" name="username" value={logindata.email} onChange={handlechange} required />
          <input type="password" placeholder="Enter password" name="password" value={logindata.password} onChange={handlechange} required/>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
export default Login;
