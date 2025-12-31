// MainLayout.jsx
import React from 'react';
import VantaWaves from './VantaWaves';
import Header from './Header';
import Hero from './Hero';
import About from './About';

const MainLayout = () => {
  return (
    <div style={{ 
      position: 'relative',
      minHeight: '100vh',
      width: '100%'
    }}>
      {/* Background */}
      <VantaWaves />
      
      {/* Content Container - This allows scrolling */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        width: '100%'
      }}>
        <Header />
        <main>
          <Hero />
          <About />
          {/* Add other sections here */}
          <div style={{ height: '100vh' }}>More content...</div>
          <div style={{ height: '100vh' }}>More content...</div>
          <div style={{ height: '100vh' }}>More content...</div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;