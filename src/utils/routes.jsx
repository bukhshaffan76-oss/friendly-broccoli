import React from 'react'
import {Routes, Route} from 'react-router-dom';
import HomeScreen from '../screens/home/home';
import AboutScreen from '../screens/about/about';
import ContactScreen from '../screens/contact/contact';
import Services from '../screens/services/services';
const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<HomeScreen />} />
      <Route path='/about' element={<AboutScreen />} />
      <Route path='/contact' element={<ContactScreen />} />
      <Route path='/services' element={<Services />} />
    </Routes>
  )
}

export default AppRoutes;
