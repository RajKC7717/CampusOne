import React from 'react';

const Footer = () => {
  // Styles for the minimal look
  const styles = {
    footer: {
      backgroundColor: '#000000',
      color: '#ffffff',
      padding: '80px 5vw 40px', // Spacious padding
      fontFamily: "'Inter', sans-serif", // Clean sans-serif
      borderTop: '1px solid rgba(255,255,255,0.1)', // Subtle separator
    },
    grid: {
      display: 'grid',
      // Auto-fit columns: minimal 200px width, filling space
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '40px',
      marginBottom: '60px',
    },
    column: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    heading: {
      fontSize: '1rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      color: '#ffffff',
      marginBottom: '10px',
    },
    linkList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    link: {
      color: '#888888',
      textDecoration: 'none',
      fontSize: '0.95rem',
      transition: 'color 0.2s ease',
      cursor: 'pointer',
    },
    // Newsletter specific styles
    newsletterInput: {
      padding: '12px 16px',
      backgroundColor: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '8px',
      color: 'white',
      width: '100%',
      marginBottom: '10px',
      outline: 'none',
    },
    subscribeBtn: {
      padding: '10px 20px',
      backgroundColor: '#ffffff',
      color: '#000000',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer',
      width: '100%',
      transition: 'background 0.2s',
    },
    bottomBar: {
      paddingTop: '40px',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '20px',
      fontSize: '0.85rem',
      color: '#555',
    }
  };

  // Hover helper
  const handleMouseEnter = (e) => e.target.style.color = '#ffffff';
  const handleMouseLeave = (e) => e.target.style.color = '#888888';

  return (
    <footer style={styles.footer}>
      <div style={styles.grid}>
        
        {/* COLUMN 1: PLATFORM */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Platform</h4>
          <ul style={styles.linkList}>
            <li><a href="/about" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>About Us</a></li>
            <li><a href="/features" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Features</a></li>
            <li><a href="/pricing" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Pricing</a></li>
            <li><a href="/contact" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Contact</a></li>
          </ul>
        </div>

        {/* COLUMN 2: RESOURCES */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Resources</h4>
          <ul style={styles.linkList}>
            <li><a href="/help" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Help Center</a></li>
            <li><a href="/docs" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Documentation</a></li>
            <li><a href="/api" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>API Docs</a></li>
            <li><a href="/blog" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Blog</a></li>
          </ul>
        </div>

        {/* COLUMN 3: LEGAL */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Legal</h4>
          <ul style={styles.linkList}>
            <li><a href="/privacy" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Privacy Policy</a></li>
            <li><a href="/terms" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Terms of Service</a></li>
            <li><a href="/cookies" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Cookie Policy</a></li>
          </ul>
        </div>

        {/* COLUMN 4: CONNECT (Newsletter) */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Connect</h4>
          <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: '1.5' }}>
            Stay updated with the latest campus news and features.
          </p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              style={styles.newsletterInput} 
            />
            <button 
              type="submit" 
              style={styles.subscribeBtn}
              onMouseOver={(e) => e.target.style.backgroundColor = '#e0e0e0'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#ffffff'}
            >
              Subscribe
            </button>
          </form>
          
          {/* Social Icons (Text Links for minimalism) */}
          <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
            <a href="#" style={{...styles.link, fontSize: '0.85rem'}}>Twitter</a>
            <a href="#" style={{...styles.link, fontSize: '0.85rem'}}>LinkedIn</a>
            <a href="#" style={{...styles.link, fontSize: '0.85rem'}}>GitHub</a>
            <a href="#" style={{...styles.link, fontSize: '0.85rem'}}>Instagram</a>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div style={styles.bottomBar}>
        <div>
          &copy; {new Date().getFullYear()} One Platform. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>Made with ❤️ for Students</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;