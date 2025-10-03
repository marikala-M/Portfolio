import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Navbar from './components/Navbar';
import Home from './components/Home/components/Home';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import './App.css';
import React from 'react'
import Resume from './components/Resume/Resume';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
        <div className="App">
      <Home />
      <About />
      <Resume/>
      <Projects />
        </div>

    </>
  )
}

export default App
