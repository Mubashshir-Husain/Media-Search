import React from 'react'
import HomePage from './pages/HomePage';
import { Route, Routes } from 'react-router-dom';
import CollectionPage from './pages/CollectionPage';
import NavBar from './components/NavBar';

import { ToastContainer } from 'react-toastify';

export default function App() {

  return (
    <div className='text-white min-h-[100vh] w-full bg-gray-900'>
    <NavBar/>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/collection' element={<CollectionPage/>} />
      </Routes>
      <ToastContainer />
    </div>
  )
}
