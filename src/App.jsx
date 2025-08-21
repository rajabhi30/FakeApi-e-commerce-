import React from 'react'
import Home from './component/Home'
import { Route, Routes } from 'react-router-dom'
import Details from "./component/Details"

const App = () => {
  return (
    <div className='h-screen w-full flex'>
        
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/details/:id" element={<Details/>}/>
        </Routes>


    </div>
  )
}

export default App
 