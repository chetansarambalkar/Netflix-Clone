import React, { useEffect } from 'react'
import Home from './pages/Home/Home.jsx'
import Login from './pages/Login/Login.jsx'
import Player from './pages/Player/Player.jsx'
import { Route, Routes, useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase.js'
  import { ToastContainer, toast } from 'react-toastify';
const App = () => {
  const navigate=useNavigate();
  useEffect(()=>{
    onAuthStateChanged(auth, async (user)=>{
    if(user){
     console.log("User Logged In")
     navigate("/");
    }
    else{
      console.log("User Logged Out")
      navigate("/login")
    }
    })
  },[])
  return (
    <div>  
   <ToastContainer  theme='dark'/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/player/:id" element={<Player/>}></Route>
      </Routes>

    </div>
  )
}

export default App
