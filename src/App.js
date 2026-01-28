// App.js
import React from 'react';
import './App.css';
import AntigravityScene from './components/AntigravityScene';
import ScrollExpandBox from './components/ScrollExpandBox';
import StealthNavbar from './components/StealthNavbar';
import HorizontalScroll from './components/HorizontalScroll';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <StealthNavbar />
      
      {/* 1. Background Layer (Fixed) */}
      <AntigravityScene />
    <section style={{ 
    height: '90vh', 
    display: 'flex', 
    flexDirection: 'column', // Stack text vertically
    justifyContent: 'center', 
    alignItems: 'center',
    color: 'white', // Text color
    pointerEvents: 'none', // Lets clicks pass through to particles
    textAlign: 'center',
     position:'fixed',
     
  }}>
    
    {/* 1. Cursive Text */}
    <h2 style={{ 
      fontFamily: "'poppins', sans-serif", // or just 'cursive' if you didn't add the link
      fontSize: '3rem', 
      fontWeight: '800',
      margin: '0',
      color: '#000000', // Matching your faint green glow
      opacity: 1,
      transform: 'translateY(105px)',
      transform: 'translateX(250px)' // Slight overlap looks nice
    }}>
      Your Campus
    </h2>

    {/* 2. Bold Text */}
    <h1 style={{ 
      fontFamily: "'Playball', cursive", // Thick modern font
      fontSize: '8rem', // VERY BIG
      fontWeight: '1000',
      transform: 'translateY(410px)',
      transform: 'translateX(415px)', 
      margin: '0',
      margin: '0',
      color: '#000000',
      textDecoration:'underline'
    }}>
      One Platform.
    </h1>

  </section>
      {/* 2. Foreground Content Layer */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        
        {/* COMPONENT 1: The "Hero" View */}
        {/* This transparent space lets you see and play with the particles */}
        <section style={{ 
          height: '100vh', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          color: '#000000',
          pointerEvents: 'none' // Lets clicks pass through to the particles
        }}>
          {/* Optional Overlay Text */}
        
        </section>

        {/* COMPONENT 2: The Pop/Expand Box */}
        {/* When you scroll here, it will trigger the expand & snap */}
        <ScrollExpandBox />

        <HorizontalScroll />
       =
        {/* COMPONENT 3: Content Below */}
       <Footer />

      </div>
    </div>
  );
}

export default App;