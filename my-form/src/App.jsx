import React from 'react'
// ૧. અહીં મેં 'Outlet' ઉમેરી દીધું છે
import { BrowserRouter, Navigate, Route, Routes, Outlet } from 'react-router-dom'

import Register from './auth/pages/Register'
import Login from './auth/pages/Login'
import Home from './frontend/pages/Home'
import DashBord from './admin/pages/DashBord'
import About from './frontend/pages/About'
import Contact from './frontend/pages/Contact'
import Services from './frontend/pages/Services'
import UserHeader from './frontend/Component/UserHeader'

// ફ્રન્ટએન્ડ લેઆઉટ
const FrontendLayout = () => {
  return (
    <>
      <UserHeader /> {/* આ નવબાર ફ્રન્ટએન્ડના બધા પેજ પર દેખાશે */}
      <Outlet />     {/* અહીં હોમ, અબાઉટ વગેરે પેજ આપોઆપ બદલાશે */}
    </>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- ૧. વગર હેડર વાળા પેજ (Auth & Admin) --- */}
        <Route path='/' element={<Navigate to='/register'/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/dashbord' element={<DashBord/>}/>

        {/* --- ૨. આ ગ્રુપમાં ફ્રન્ટએન્ડના પેજ મૂક્યા એટલે બધામાં હેડર દેખાશે --- */}
        <Route element={<FrontendLayout />}>
          <Route path='/home' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/services' element={<Services/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
