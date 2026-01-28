import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WavyTimeline = () => {
  const containerRef = useRef(null);
  
  // Data for the 3 distinct flows
  const flows = [
    {
      role: "Students",
      color: "#ffffff", // Coral/Orange
      steps: ["Sign Up", "Join Clubs", "Browse Events", "Book Resources", "Collaborate"]
    },
    {
      role: "Organizers",
      color: "#ffffff", // Teal
      steps: ["Create Event", "Request Assets", "Get Approval", "Publish", "Track Stats"]
    },
    {
      role: "Admins",
      color: "#ffffff", // Yellow
      steps: ["Monitor Dash", "Approve Reqs", "View Analytics", "Gen Reports", "Audit Logs"]
    }
  ];

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top", 
          
          // --- UPDATED SCROLL LENGTH ---
          // Reduced from 4000 to 2000.
          // This creates a ~200vh scroll interaction (much quicker but still smooth).
          end: "+=1000",   
          
          scrub: 1,        
          pin: true,       
          anticipatePin: 1
        }
      });

      tl.to('.progress-path', {
        strokeDashoffset: 0, 
        ease: "none",
        duration: 10
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  // --- SVG PATH GENERATOR ---
  const generateWavyPath = (width, height, steps) => {
    const startX = width / 2;
    const availableHeight = height - 40; 
    const segmentHeight = availableHeight / (steps - 1);
    const amplitude = 25; 
    
    let path = `M ${startX} 20`; 

    for (let i = 0; i < steps - 1; i++) {
      const currentY = 20 + (i * segmentHeight);
      const nextY = 20 + ((i + 1) * segmentHeight);
      const midY = (currentY + nextY) / 2;
      const controlX = i % 2 === 0 ? startX + amplitude : startX - amplitude;
      
      path += ` Q ${controlX} ${midY}, ${startX} ${nextY}`;
    }
    
    return path;
  };

  return (
    <div 
      ref={containerRef} 
      style={{ 
        height: "110vh", 
        width: "100%", 
        backgroundColor: "#050505", 
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center", 
        alignItems: "center",
        padding: "0",
        position: "relative",
        overflow: "hidden"
      }}
    >
      
      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "4vh", zIndex: 2 }}>
        <h2 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "2rem", fontWeight: "700", margin: "0" }}>
          HOW IT WORKS
        </h2>
        <p style={{ color: "#888", fontSize: "0.9rem", marginTop: "5px" }}>Scroll to fill the timeline</p>
      </div>

      {/* COLUMNS WRAPPER */}
      <div 
        style={{ 
          display: "flex", 
          justifyContent: "center", 
          gap: "2vw", 
          width: "95%", 
          height: "75vh", 
        }}
      >
        {flows.map((flow, flowIdx) => {
          const pathString = generateWavyPath(200, window.innerHeight * 0.75, flow.steps.length);
          
          return (
            <div 
              key={flow.role} 
              style={{ 
                flex: 1, 
                maxWidth: "280px",
                position: "relative",
                display: "flex",
                flexDirection: "column", 
                alignItems: "center",
                justifyContent: "flex-start"
              }}
            >
              
              {/* HEADINGS AT TOP */}
              <h3 style={{ 
                color: flow.color, 
                textTransform: "uppercase", 
                letterSpacing: "2px",
                fontSize: "1.1rem",
                margin: "0 0 20px 0", 
                fontWeight: "600",
                textShadow: `0 0 10px ${flow.color}40`
              }}>
                {flow.role}
              </h3>

              <div style={{ position: "relative", width: "100%", height: "100%" }}>
                
                {/* --- THE SVG TRACK --- */}
                <svg 
                  width="200" 
                  height="100%" 
                  style={{ 
                    position: "absolute", 
                    top: 0, 
                    left: "50%", 
                    transform: "translateX(-50%)", 
                    overflow: "visible" 
                  }}
                >
                  <path 
                    d={pathString} 
                    stroke="rgba(255,255,255,0.1)" 
                    strokeWidth="4" 
                    fill="none" 
                    strokeLinecap="round"
                  />
                  
                  <path 
                    className="progress-path"
                    d={pathString} 
                    stroke={flow.color} 
                    strokeWidth="4" 
                    fill="none" 
                    strokeLinecap="round"
                    strokeDasharray="2500" 
                    strokeDashoffset="2500"
                  />
                </svg>

                {/* --- THE STEPS --- */}
                <div style={{ width: "100%", height: "100%", position: "relative" }}>
                  {flow.steps.map((step, i) => {
                    const totalH = (window.innerHeight * 0.75) - 40;
                    const stepH = totalH / (flow.steps.length - 1);
                    const topPos = 20 + (i * stepH);
                    
                    return (
                      <div 
                        key={step} 
                        style={{ 
                          position: "absolute", 
                          top: `${topPos}px`, 
                          left: "50%", 
                          transform: "translate(-50%, -50%)", 
                          display: "flex", 
                          flexDirection: "column", 
                          alignItems: "center",
                          width: "180px",
                          zIndex: 5
                        }}
                      >
                        <div style={{ 
                          width: "14px", 
                          height: "14px", 
                          backgroundColor: "#050505", 
                          border: `2px solid ${flow.color}`,
                          borderRadius: "50%",
                          marginBottom: "8px",
                          zIndex: 10
                        }} />
                        
                        <div style={{ 
                          backgroundColor: "rgba(255,255,255,0.03)",
                          padding: "6px 12px",
                          borderRadius: "8px",
                          border: "1px solid rgba(255,255,255,0.05)",
                          textAlign: "center"
                        }}>
                          <span style={{ 
                            color: "white", 
                            fontSize: "0.85rem", 
                            fontWeight: "400",
                            whiteSpace: "nowrap"
                          }}>
                            {step}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WavyTimeline;