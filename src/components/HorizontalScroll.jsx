import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HorizontalScroll = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);

  // --- DATA FOR CARDS ---
  const cards = [
    {
      id: 1,
      title: "Event Management",
      desc: "From idea to execution in 3 clicks.",
      icon: "🗓️", // Placeholder for your "Calendar with checkmark"
      color: "#e8f5e9", // Soft Mint
      textColor: "#1b5e20",
      accent: "#4caf50"
    },
    {
      id: 2,
      title: "Resource Booking",
      desc: "Book rooms & equipment instantly.",
      icon: "🏢", // Placeholder for "3D room"
      color: "#e3f2fd", // Soft Blue
      textColor: "#0d47a1",
      accent: "#2196f3"
    },
    {
      id: 3,
      title: "Club Collaboration",
      desc: "Cross-club events made simple.",
      icon: "🔗", // Placeholder for "Network nodes"
      color: "#f3e5f5", // Soft Lavender
      textColor: "#4a148c",
      accent: "#9c27b0"
    },
    {
      id: 4,
      title: "Real-time Analytics",
      desc: "Data-driven decision making.",
      icon: "📊", // Placeholder for "Growing chart"
      color: "#fff3e0", // Soft Peach
      textColor: "#e65100",
      accent: "#ff9800"
    },
    {
      id: 5,
      title: "Smart Notifications",
      desc: "Never miss an update.",
      icon: "🔔", // Placeholder for "Bell"
      color: "#ffebee", // Soft Rose
      textColor: "#b71c1c",
      accent: "#f44336"
    },
    {
      id: 6,
      title: "Secure Access",
      desc: "Right permissions, right people.",
      icon: "🛡️", // Placeholder for "Shield"
      color: "#eceff1", // Soft Grey
      textColor: "#263238",
      accent: "#607d8b"
    }
  ];

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      
      // Calculate how far to scroll horizontally
      // Total width = (Card Width + Gap) * Number of Cards
      // But we subtract one viewport width so it stops exactly at the last card
      const totalWidth = sectionRef.current.scrollWidth;
      const amountToScroll = totalWidth - window.innerWidth;

      gsap.to(sectionRef.current, {
        x: -amountToScroll, // Move left by this amount
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top", // Start when top of container hits top of screen
          end: "+=2500", // Scroll distance (how "long" the scroll feels)
          pin: true, // Lock vertical scroll
          scrub: 1, // Smooth interaction
          invalidateOnRefresh: true,
        }
      });

    }, triggerRef);

    return () => ctx.revert();
  }, []);

  // --- STYLES ---
  const containerStyle = {
    width: "100%",
    height: "100vh",
    overflow: "hidden", // Hide the horizontal overflow
    backgroundColor: "#000000", // Dark background behind the cards
    position: "relative"
  };

  const trackStyle = {
    display: "flex",
    width: "fit-content", // Allow it to be as wide as needed
    height: "100%",
    padding: "0 5vw", // Initial padding
    alignItems: "center", // Vertically center the cards
    gap: "5vw" // Gap between cards
  };

  const cardStyle = (bgColor, textColor) => ({
    width: "50vw", // Massive cards
    height: "70vh",
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: "40px",
    border: '1px solid rgba(255,255,255,0.1)',
    padding: "60px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    flexShrink: 0, // Prevent cards from squishing
    color: 'white',
    position: "relative",
    cursor: "pointer",
    transition: "transform 0.4s ease", // For hover effect
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)"
  });

  // Simple hover animation reference
  const hoverScale = (e) => e.currentTarget.style.transform = "scale(1.02)";
  const hoverReset = (e) => e.currentTarget.style.transform = "scale(1)";

  return (
    // Outer Trigger Div (Pins the screen)
    <div ref={triggerRef} style={containerStyle}>
      
      {/* Inner Track Div (Moves sideways) */}
      <div ref={sectionRef} style={trackStyle}>
        
        {/* Intro Text (Optional - sits before the first card) */}
        <div style={{ width: "30vw", flexShrink: 0, color: "white", paddingLeft: "5vw" }}>
          <h2 style={{ fontSize: "4rem", fontFamily: "'Montserrat', sans-serif", lineHeight: 1 }}>
            Why <br/> Choose <br/> Us?
          </h2>

        </div>

        {/* Render Cards */}
        {cards.map((card) => (
          <div 
            key={card.id} 
            style={cardStyle(card.color, card.textColor)}
            onMouseEnter={hoverScale}
            onMouseLeave={hoverReset}
          >
            {/* Top: Icon & Title */}
            <div>
              <div style={{ 
                fontSize: "5rem", 
                marginBottom: "20px",
                background: "rgba(255,255,255,0.5)",
                width: "120px",
                height: "120px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "30px"
              }}>
                {card.icon}
              </div>
              <h3 style={{ fontSize: "3rem", fontWeight: "800", fontFamily: "sans-serif" }}>
                {card.title}
              </h3>
            </div>

            {/* Bottom: Description & Interactive Hint */}
            <div>
              <p style={{ fontSize: "1.5rem", fontWeight: "500", opacity: 0.8, maxWidth: "80%" }}>
                {card.desc}
              </p>
              
              <div style={{ 
                marginTop: "40px", 
                padding: "15px 30px", 
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: "50px",
                width: "fit-content",
                fontSize: "1rem",
                fontWeight: "bold",
                textTransform: "uppercase"
              }}>
                Explore Feature &rarr;
              </div>
            </div>
            
            {/* Visual Decoration (Circle) */}
            
          </div>
        ))}
        
        {/* End Buffer to ensure the last card clears the edge */}
        <div style={{ width: "5vw", flexShrink: 0 }} />

      </div>
    </div>
  );
};

export default HorizontalScroll;