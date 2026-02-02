import { useState } from 'react'

import './App.css'

function App() {
  const [color, setColor]=useState("white")

  return (
    <>
      <div className='w-full h-screen duration-200'
        style={{backgroundColor:color}}
      >
        <div className='fixed flex flex-wrap justify-center
         bottom-20 inset-x-0 px-2'>
          
          <div className='flex flex-wrap justify-center
          gap-3 shadow-lg bg-white px-3 py-3 rounded-2xl'>

           <button onClick={()=> setColor("red")} className='outline-none px-4 py-1
            rounded-xl text-white shadow-2xl' style={{backgroundColor:"red"}}>
              Red
            </button>

            <button onClick={()=> setColor("green")} className='outline-none px-4 py-1
            rounded-xl text-white shadow-2xl' style={{backgroundColor:"green"}}>
              Green
            </button>

            <button onClick={()=> setColor("yellow")} className='outline-none px-4 py-1
            rounded-xl text-black shadow-2xl' style={{backgroundColor:"yellow"}}>
              Yellow
            </button>

            <button onClick={()=> setColor("blue")} className='outline-none px-4 py-1
            rounded-xl text-white shadow-2xl' style={{backgroundColor:"blue"}}>
              Blue
            </button>

            <button onClick={()=> setColor("pink")} className='outline-none px-4 py-1
            rounded-xl text-white shadow-2xl' style={{backgroundColor:"pink"}}>
              Pink
            </button>

            <button onClick={()=> setColor("black")} className='outline-none px-4 py-1
            rounded-xl text-white shadow-2xl' style={{backgroundColor:"black"}}>
              Black
            </button>

            <button onClick={()=> setColor("grey")} className='outline-none px-4 py-1
            rounded-xl text-white shadow-2xl' style={{backgroundColor:"grey"}}>
              Grey
            </button>

            <button onClick={()=> setColor("orange")} className='outline-none px-4 py-1
            rounded-xl text-white shadow-2xl' style={{backgroundColor:"orange"}}>
              Orange
            </button>

          </div>
         </div>
      </div>
    </>
  )
}

export default App
