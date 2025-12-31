import React from 'react';
import VantaWaves from './components/VantaWaves';
import Header from './components/main/Header';
import Hero from './components/main/Hero';
import About from './components/main/About';
import Skills from './components/main/Skills';
import Projects from './components/main/Projects';
import Contact from './components/main/Contact';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Background - Fixed */}
      <VantaWaves />

      {/* Content Container - Scrollable */}
      <div className="content-container">
        <Header />
        <main className="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;