import { useState,useEffect } from 'react'
import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [color, setColor] = useState("orange")
  return (
    <>
    <div
      className="w-full h-screen mb-5  p-20 md:p-20"
      style={{ backgroundColor: color }}
    >
      <div>
        <h3 className='text-4xl text-white mt-3 mb-5'>Hello Coders</h3>
      </div>
      <div className="flex justify-center gap-4">
        <button
          className="bg-white text-black px-4 py-2 focus:bg-red-400 rounded shadow"
          onClick={() => setColor("red")}
        >
          Red
        </button>
        <button
          className="bg-white text-black px-4 py-2 focus:bg-green-700 rounded shadow"
          onClick={() => setColor("green")}
        >
          Green
        </button>
        <button
          className="bg-white text-black px-4 py-2 focus:bg-blue-700 rounded shadow"
          onClick={() => setColor("blue")}
        >
          Blue
        </button>
        <button
          className="bg-white text-black px-4 py-2 focus:bg-black focus:text-white rounded shadow"
          onClick={() => setColor("black")}
        >
          Black
        </button>
      </div>
      
    </div>
  
    </>
    
    
  )
}

export default App
