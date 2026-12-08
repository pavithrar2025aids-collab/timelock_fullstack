import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API from '../components/api';
import { decode, email, jwt } from 'zod';
import { jwtDecode } from "jwt-decode";
function Login() {
  const location = useLocation();
  const [logindata, setLogindata] = useState({
    email: "",
    password: ""
  });
  const navigate = useNavigate();
  function handlechange(e) {
    e.preventDefault();
    setLogindata({...logindata,[e.target.name]: e.target.value
    });
  }
  const formsubmit = async(e) => {
    e.preventDefault();
  //  const registerdata=location.state;
     try{
      const response=await API.post("/api/auth/login",logindata)
      if(response.data.success===true){
          localStorage.setItem("token",response.data.token)
          const decode =jwtDecode(response.data.token)
          console.log(decode)
      if(decode.role==="admin"){
          alert("login successful!")
          navigate("/admin/Admindashboard",
          {state:response.data.user})
      }else{
          alert("login successful!")
          navigate("/dashboard",
          {state:response.data.user})
          }
       }
   } catch(error){
    console.log(error.response.data)
   }
  }
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>TIMELOCK</h1>
        <p>Secure file sharing with controlled access</p>
         <form onSubmit={formsubmit} >
          <input type="email" placeholder="Enter your email" name="email" value={logindata.email} onChange={handlechange} required />
          <input type="password" placeholder="Enter password" name="password" value={logindata.password} onChange={handlechange} required/>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
export default Login;
