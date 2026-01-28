import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollExpandBox = () => {
  const containerRef = useRef(null);
  const boxRef = useRef(null);
  const statsRef = useRef([]); 
  statsRef.current = [];

  const addToStatsRef = (el) => {
    if (el && !statsRef.current.includes(el)) {
      statsRef.current.push(el);
    }
  };

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      
      // --- 1. BOX EXPANSION ANIMATION ---
      gsap.fromTo(boxRef.current, 
        {
          width: "300px",
          height: "300px",
          borderRadius: "100px",
          opacity: 0.8,
        },
        {
          width: "100vw",
          height: "100vh",
          borderRadius: "0px",
          opacity: 1,
          ease: "none", // Linear is better for scrubbing
          
          scrollTrigger: {
            trigger: containerRef.current,
            
            // Start expanding immediately when the box enters the viewport
            start: "top bottom", 
            
            // Finish exactly when the box hits the top of the screen
            end: "top top", 
            
            scrub: 0.5, // Reduced scrub lag for snappier response
            pin: true,  // Locks the box in place once it hits the top
            
            // Smoothly snap to the finished full-screen state
            snap: {
              snapTo: 1,
              duration: { min: 0.1, max: 0.3 },
              ease: "power1.inOut"
            }
          }
        }
      );

      // --- 2. STATS COUNTING ANIMATION ---
      statsRef.current.forEach((stat) => {
        const endValue = parseInt(stat.getAttribute('data-target'), 10);
        
        gsap.fromTo(stat, 
          { innerText: 0, opacity: 0, y: 20 },
          {
            innerText: endValue,
            opacity: 1,
            y: 0,
            duration: 2,
            ease: "power3.out",
            snap: { innerText: 1 }, 
            
            scrollTrigger: {
              trigger: boxRef.current,
              // Start counting as soon as the box locks full screen
              start: "top top", 
              toggleActions: "play none none reverse"
            },
            onUpdate: function() {
              this.targets()[0].innerText = Math.ceil(this.targets()[0].innerText);
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  // --- STYLES ---
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr 1fr', 
    gridTemplateRows: '1fr 1fr',
    gap: '20px',
    width: '85%',
    height: '70%',
    opacity: 0, 
    animation: 'fadeIn 1s ease-in forwards 0.5s' 
  };

  const cardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(10px)',
    borderRadius: '24px',
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    border: '1px solid rgba(255,255,255,0.1)',
    transition: 'transform 0.3s ease',
    cursor: 'default'
  };

  const hoverEnter = (e) => e.currentTarget.style.transform = 'translateY(-5px)';
  const hoverLeave = (e) => e.currentTarget.style.transform = 'translateY(0)';

  return (
    <div 
      ref={containerRef} 
      style={{ 
        // 1. TALL CONTAINER: Needed for the scroll-scrub effect
        height: "100vh", 
        width: "100%", 
        display: "flex", 
        justifyContent: "center", 
        
        // 2. ALIGN TOP: Keeps box at the very top (Fixes the gap inside container)
        alignItems: "flex-start", 
        
        // 3. NEGATIVE MARGIN: Pulls the whole component UP to overlap the previous section
        // This removes the "100vh gap" between sections
        marginTop: "-100vh",
        
        backgroundColor: "transparent", 
      }}
    >
      <div 
        ref={boxRef} 
        style={{ 
          backgroundColor: "#000000", 
          display: "flex", 
          flexDirection: 'column',
          justifyContent: "center", 
          alignItems: "center", 
          color: "white",
          boxShadow: "0 -25px 50px -12px rgba(0, 0, 0, 0.5)", // Shadow helps it "overcome" visually
          zIndex: 10,
          overflow: 'hidden' 
        }}
      >
        
        {/* HEADER */}
        <h2 style={{ marginBottom: '40px', fontFamily: "'Montserrat', sans-serif", fontSize: '2rem', opacity: 0.8 }}>
          LIVE METRICS
        </h2>

        {/* BENTO GRID */}
        <div style={gridStyle}>
          
          {/* 1. HERO CARD */}
          <div 
            style={{ ...cardStyle, gridRow: 'span 2', background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))' }}
            onMouseEnter={hoverEnter} onMouseLeave={hoverLeave}
          >
            <span style={{ fontSize: '1rem', color: '#aaffc3', textTransform: 'uppercase', letterSpacing: '2px' }}>
              Community
            </span>
            <div style={{ fontSize: '6rem', fontWeight: '800', margin: '10px 0', fontFamily: 'sans-serif' }}>
              <span ref={addToStatsRef} data-target="42">0</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '500' }}>Active Clubs</h3>
            <p style={{ marginTop: '10px', color: '#888', fontSize: '0.9rem', lineHeight: '1.4' }}>
              From Robotics to Poetry, find your tribe.
            </p>
          </div>

          {/* 2. Events */}
          <div style={cardStyle} onMouseEnter={hoverEnter} onMouseLeave={hoverLeave}>
             <span style={{ fontSize: '0.85rem', color: '#aaa' }}>This Month</span>
             <div style={{ fontSize: '3.5rem', fontWeight: '700', margin: '5px 0' }}>
               <span ref={addToStatsRef} data-target="18">0</span>
             </div>
             <div>Events Scheduled</div>
          </div>

          {/* 3. Resources */}
          <div style={cardStyle} onMouseEnter={hoverEnter} onMouseLeave={hoverLeave}>
             <span style={{ fontSize: '0.85rem', color: '#aaa' }}>Library</span>
             <div style={{ fontSize: '3.5rem', fontWeight: '700', margin: '5px 0' }}>
               <span ref={addToStatsRef} data-target="850">0</span>+
             </div>
             <div>Resources</div>
          </div>

          {/* 4. Happy Students */}
          <div style={{ ...cardStyle, gridColumn: 'span 2' }} onMouseEnter={hoverEnter} onMouseLeave={hoverLeave}>
             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <span style={{ fontSize: '0.85rem', color: '#aaa' }}>Satisfaction</span>
                  <div style={{ fontSize: '4rem', fontWeight: '700', margin: '0' }}>
                    <span ref={addToStatsRef} data-target="1200">0</span>+
                  </div>
                  <div>Happy Students</div>
                </div>
                <div style={{ height: '50px', width: '100px', background: 'linear-gradient(90deg, transparent, #aaffc3)', opacity: 0.2, borderRadius: '50px' }}></div>
             </div>
          </div>

        </div>
        <style>{`@keyframes fadeIn { to { opacity: 1; } }`}</style>
      </div>
    </div>
  );
};

export default ScrollExpandBox;