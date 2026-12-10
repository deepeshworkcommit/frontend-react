import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Card from "./Components/Card"
import './App.css'

function App() {
  
  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl'>Hello</h1>
      <Card name="Deepesh" age="24"/>
    </>
  )
}

export default App
