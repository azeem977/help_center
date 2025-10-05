import React from 'react'

const Login = () => {
  return (
    <>
      
      <div>
      <div className="login-container">
    <h2>Login</h2>
    <p>Please enter your email and password to login your account.</p>
    <input type="text" className="input-field" placeholder="Type email / Phone Number"/>
    <input type="password" className="input-field" placeholder="Type password"/>
    <div className="checkbox-container"/>
      <input type="checkbox" id="rememberMe"/>
      <label  >Remember me on this site</label>

    <button className="login-button">Login</button>
    </div>
  </div>
       

    
     </>
  )
}

export default Login