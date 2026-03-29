import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Home from'./views/Home.jsx' 
import Bmi from'./views/Bmi.jsx' 
import Bmr from'./views/Bmr.jsx' 
import Car from'./views/Car.jsx' 



export default function App() {
  return (
    <>
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Bmi" element={<Bmi />}/>
        <Route path="/Bmr" element={<Bmr />} />
        <Route path="/Car" element= {<Car />} />
      </Routes>
    </BrowserRouter>
    </>
      
    
    )
  

}