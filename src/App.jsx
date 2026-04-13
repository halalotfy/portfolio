import './App.css'

import Home from './pages/Home';
import Projectspage from './pages/Projectspage';
import Project from './pages/Project';
import About from './pages/About';

import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "./homeComponent/ScrollToTop";

function App() {


  return (
    <BrowserRouter>
      <ScrollToTop></ScrollToTop>
      <div className='app-shell'>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/projects" element={<Projectspage />}></Route>
          <Route path="/project/:id" element={<Project />}></Route>
          <Route path="/about" element={<About />}></Route>
        </Routes>
      </div >
    </BrowserRouter>

  )
}

export default App
