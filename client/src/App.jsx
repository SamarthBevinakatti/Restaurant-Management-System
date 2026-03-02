import React from 'react'
import { createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Login from './Components/Login'
import SignUp from './Components/SignUp'
import AddFood from './Components/AddFood'
import FoodList from './Components/FoodList'
import FoodDetails from './Components/FoodDetails'
import EditFood from './Components/EditFood'
import AddRestaurant from './Components/AddRestaurant'
import AddNgo from './Components/AddNgo'
import NgoDashboard from './Components/NgoDashboard'
import RestaurantDashboard from './Components/RestaurantDashBorad'




const App = () => {
  return (
    <>
   <Routes>
     <Route path='/' element={<Navbar/>}/>
     <Route path='/login' element= {<Login/>}/>
     <Route path='/register' element={<SignUp/>}/>
     <Route path='/food' element={<AddFood/>}/>
     <Route path='/foodlist' element={<FoodList/>} />
     <Route path='/food/:id' element={<FoodDetails/>}/>
     <Route path='edit-food/:id' element={<EditFood/>}/>
     <Route path='/addrestaurant' element={<AddRestaurant/>}/>
     <Route path='/addngo' element={<AddNgo/>}/>
     <Route path='/ngodashboard' element={<NgoDashboard/>}/>
     <Route path='/restaurantdashboard' element={<RestaurantDashboard/>}/>
   </Routes>
    </>
  )
}

export default App