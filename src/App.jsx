import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Letout from './layout/Letout'
import Userdetail from './pages/Userdetail'
import Edituser from './pages/Edituser'

import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import { AuthProvider } from './context/AuthContext'
import Register from './pages/Register'

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Routes>

          <Route path='/login' element={<Login />} />

          <Route path='/' element={<Letout />}>

            <Route index element={<Home />} />

            <Route path='about' element={<About />} />

            <Route
              path='Userdetail'
              element={
                <ProtectedRoute>
                  <Userdetail />
                </ProtectedRoute>
              }
            />

            <Route
              path='edituser/:id'
              element={
                <ProtectedRoute>
                  <Edituser />
                </ProtectedRoute>
              }
            />

             <Route path='register' element={<Register/>} />

          </Route>

        </Routes>

      </AuthProvider>
    </BrowserRouter>
  )
}

export default App