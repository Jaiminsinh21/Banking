import React from 'react'
import {useNavigate} from "react-router-dom";

import logo from "../assets/photo1.jpg"


const Login = () => {

    const navigate = useNavigate();

 function goToVerify(){
        navigate("./Verifypage");
    }
  return (
    <div className='logincontainer'>


      <img src={logo} alt="logo"  width="500px" height="600px"  />

      <div className='right-logincontainer'> 

        <h2>Log in</h2>
       <label htmlFor="text">Account number</label>
        <input type="number" width="150px"/>

       <label htmlFor="password">Password</label>
        <input type="password" />

        <button onClick={goToVerify}>login</button>
        <a href="">Forgot your password?</a>
        </div>  
    </div>
  )
}

export default Login