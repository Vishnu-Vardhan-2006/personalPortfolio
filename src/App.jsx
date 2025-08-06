import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from './Pages/Home'
import About from './Pages/About'
import Certificates from './Pages/Certificates'
import Contact from './Pages/Contact'
import Skills from './Pages/Skills'
import Resume from './Pages/Resume'
import Portfolio from './Pages/Portfolio'
import Navbar from './Componets/Navbar'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
         
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/skills' element={<Skills/>}/>
        <Route path="/certificates" element={<Certificates/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
        <Route path='/resume' element={<Resume/>}/>
        <Route path='contact' element={<Contact/>}/>
      </Routes>
     
    </div>
  )
}

export default App