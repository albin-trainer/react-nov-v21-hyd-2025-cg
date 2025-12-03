import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Menu from './components/Menu'
import { Route, Routes } from 'react-router-dom'
import Customers from './components/Customers'
import CustomerForm from './components/CustomerForm'
function App() {
    return (
    <>    
    <Menu/>
    <Routes>
        <Route path='/customers' element={<Customers/>} />
        <Route path='/form/:id' element={<CustomerForm/>}/>

    </Routes>
   
    </>
  )
}

export default App
