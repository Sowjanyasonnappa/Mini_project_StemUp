import { useState } from 'react'
import './App.css'
import { ThemeProvider } from './ThemeProvider'
import Navbar from './Navbar'
import ToggleButton from './ToggleButton'
import ThemeP from './ThemeP'

function App() {
  
  return (
    <ThemeProvider>
   <div>
    <Navbar />
    <ToggleButton />
    <ThemeP />
   </div>
   </ThemeProvider>
  )
}

export default App
