// import logo from './logo.svg';
import './App.css';
import './Styles.css';
import './main.css';
import {BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import About from './components/About';
import Footer from './components/Footer';
import Skills from  './components/Skills';
import Technologies from './components/Technologies';
import Resume from './components/Resume';
import Services from './components/Services';
import Workshops from './components/Workshops';
import Contact from './components/Contact';
import Navbar from './components/Navbar';


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/services" element={<Services />} />
        <Route path="/workshops" element={<Workshops />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
    // <>
    // <Navbar/>
    // <Hero/>
    // <About/>
    // <Skills/>
    // <Technologies/>
    // <Resume/>
    // <Services/>
    // <Workshops/>
    // <Contact/>
    // <Footer/>
    // </>
  );
}

export default App;
