import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "../Chat_css/register.css"


function Register() {

    const [username,setUsername]=useState("")
    const [email,setEmail]=useState("")
      const [password,setPassword]=useState("")
      const navigate=useNavigate()

       
       const handleRegister = async () => {

          const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
          })

          const data=await res.json()
          alert(data.message)

          
   navigate("/login")
        }

  return (

  
        
 

    <div  className="register-container">

          <h2>Register</h2>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)}  required /><br /><br />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} required /><br /><br />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} required/><br /><br />
      <button onClick={handleRegister}>Register</button>
    
    </div>
  )
}
export default Register
