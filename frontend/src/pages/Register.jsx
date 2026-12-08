import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerschema } from "../components/formschema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/api";
function Register() {
  const navigate = useNavigate();
  const {register,handleSubmit, formState: { errors }} = useForm({ resolver: zodResolver(registerschema)
     });
    const onSubmit=async(data)=> {
      console.log(data)
    try{
      console.log(data)
      const response=await API.post("/api/auth/register", data);
      console.log(response)
      if(response.data.success===true){
      alert("registration success")
      navigate("/login")
      }
    }catch(error){
    console.log(error.response.data)
  }
}
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>TIMELOCK</h1>
        <p>Create your account</p>
        <form onSubmit={handleSubmit(onSubmit)}>
         <input type="name" placeholder="Enter your name" {...register("name")} />
         <p>{errors.name?.message}</p>
          <input type="email" placeholder="Enter your email" {...register("email")} />
          <p>{errors.email?.message}</p>
          <input type="password" placeholder="Create password" {...register("password")} />
          <p>{errors.password?.message}</p>
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}
export default Register;
