import React from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Task from './components/Task'

import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    <>
      <ToastContainer />

      <Navbar />

      <Task />
    </>
  )
}

export default App