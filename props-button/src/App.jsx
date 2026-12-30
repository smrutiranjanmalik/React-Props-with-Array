import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Student from './assets/MyButton/Student'
import Fruit from './assets/Fruit'


function App() {
 
let MyArr=["apple","mango","banana","orange"]
  return (
    <>
   <Fruit item={MyArr}/>
    </>
  )
}

export default App
