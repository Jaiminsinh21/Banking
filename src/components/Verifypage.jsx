import React from 'react'
import { useNavigate } from 'react-router-dom';
import logo from "../assets/photo1.jpg"


const Verifypage = () => {
  const navigate = useNavigate();

  function mainpage() {
    navigate("./Mainbar");
  }
  return (
    <div className='verifyconatiner'>

      <img src={logo} alt="logo" width="500px" height="600px" />


      <div className='right-verifycontainer'>

        <h2>Verify your identity</h2>
        <p> We've just sent a text message with your security code on the number +45** ** **89 </p>

        <p>Pleaes enter the code in order to continue.</p>

        <div className='input-text'>
          <input type="text" />
          <input type="text" />
          <input type="text" />
          <input type="text" />
        </div>

        <button onClick={mainpage}> Verify</button>
        <a href="">Forgot your Password </a>
      </div>
    </div>


  )
}

export default Verifypage