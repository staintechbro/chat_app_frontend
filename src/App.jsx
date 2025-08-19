
import React from 'react'
import Navbar from './componentssss/Navbar'
import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage';
import SignUpPage from './pages/SignupPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import { useAuthStore } from './store/useAuthStore';
import { useThemeStore } from './store/useThemeStore';

import { useEffect } from 'react';

import {Loader} from 'lucide-react'
 import { Toaster } from 'react-hot-toast';

const App = () => {
  const {authUser, checkAuth, isCheckingAuth, onlineUsers} = useAuthStore()

 const { theme } = useThemeStore();

 console.log({onlineUsers})

  useEffect(() => {
    checkAuth()
  }, [checkAuth])
    
  console.log({authUser})


  if (isCheckingAuth && !authUser) {
    return (
      <div className='flex justify-center items-center h-screen'>
       <Loader className='animate-spin' size={40} color="black" />
      </div>
    );

  }
  return (
   <div data-theme={ theme}>
     <Navbar/>
      <Routes> 
        {/* if the user is logged in, show the home page, otherwise show the login page */}
        <Route path="/" element= {authUser ? <HomePage /> : <Navigate to="/login" />} />
        {/* if the user is not logged in, show the signup page, otherwise show the home page */}
        <Route path="/signup" element= {!authUser ? <SignUpPage /> : <Navigate to="/" />} />
        {/* if the user is not logged in, show the login page, otherwise show the home page */}
        <Route path="/login" element= {!authUser ? <LoginPage/> : <Navigate to="/" />} />
        <Route path="/settings" element= { <SettingsPage /> } />
        {/* if the user is not logged in, show the profile page, otherwise show the home page  */}
        <Route path="/profile" element= { authUser ?<ProfilePage /> : <Navigate to="/login"/>} />
      </Routes>
      <Toaster/>
   </div>
  )
}

export default App;
