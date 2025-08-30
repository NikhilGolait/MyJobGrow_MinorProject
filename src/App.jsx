import React from 'react';
import Navbar from './Navbar';
import './App.css';
import { BrowserRouter, Route, Routes} from 'react-router-dom';
import About from './About';
import Contact from './Contact';
import Home from './Home';
function App() {
  return ( 
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path ="/About" element ={<About/>}/>
      <Route path = "/Contact" element = {<Contact/>}/>
    </Routes>
    </BrowserRouter>
  );
}





export default App;




