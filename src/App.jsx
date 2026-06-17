import { useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import RandomActivity from './components/RandomActivity'

export default function App() {
  return (
    <div className="App">
      <RandomActivity />
    </div>
  )
}
