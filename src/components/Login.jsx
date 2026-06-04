import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {   Flip, toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';
const Login = () => {
  const[showPassword,setshowPassword]=useState(false)
  const[userName,setuserName]=useState("")
  const[password,setPassword]=useState("")
  const[data,setData]=useState([]);
const navigate=useNavigate();

useEffect(()=>{
  axios.get('https://mocki.io/v1/52db5e56-abd5-45b2-bcbd-cc74d540c07e')
  .then((res) => {
    console.log(res.data);
        setData(res.data); 
        
      })
      
},[])

  const submitLogin=()=>{

    const userExists = data.find(user => 
      user.name.toLowerCase() === userName.trim().toLowerCase() &&
      user.password === password.trim()
    );
    (userName.trim() ==='' || password.trim() ==='')
    ? Swal.fire({
        title: 'Oops...',
        text: 'Please fill the input',
        icon: 'warning',
        confirmButtonColor: '#3085d6',
        background: '#FAF7FC', 
        color: 'darkred'
      })
    :userExists
    ? Swal.fire({
        title: 'Successful!✔',
        text: 'Logging in...',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      }).then(() => {
        navigate("/dashboard");
      })

      : toast.error('No user found!',{
        position: "top-center",
        theme:"light",
        autoClose:true,
        transition:Flip
      }

      );
  };


  return (
    <>
    <ToastContainer />
    <div className="hero">
        <div className="box">
          <h3>Login</h3>
          <div className="user">
<input type="text" placeholder="Enter your name"style={{position:'relative'}} value={userName} onChange={(e)=>setuserName(e.target.value)}/>
          <i className="fa-solid fa-user" style={{position:'absolute',left:'84%',top:'22%'}} ></i>
          </div>
          <div className="pass">

          <input type={showPassword ? "text" : "password"} style={{position:'relative'}}placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
<i className={showPassword ?"fa-solid fa-eye" :"fa-solid fa-eye-slash"} style={{position:'absolute',left:'84%',top:'36%'}}
onClick={()=>setshowPassword(!showPassword)}
></i>
          </div>
          <div className="check">
           
            <label>Remember me</label>
            <p>Forgot password ?</p>
          </div>
          <button type="submit" onClick={submitLogin}>
            <span>Login</span>
          </button>
          <p>Don't have an account?<span>Register</span> </p>
        </div>
    </div>
    </>
  )
}

export default Login