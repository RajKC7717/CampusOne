import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './global.css'; 
import studentImg from '../assets/student.png';
import bellImg from '../assets/bell.png';
import announcementImg from '../assets/announcement.png';

// --- IMPORT YOUR IMAGES HERE ---
// import studentImg from '../assets/student.png';
// import bellImg from '../assets/bell.png';
// import announcementImg from '../assets/announcement.png';

const AntigravityScene = () => {
  const mountRef = useRef(null);
  const glowRef = useRef(null);

// --- NEW: Scroll Listener for Black Background & Hiding Elements ---
  useEffect(() => {
    const handleScroll = () => {
      if (mountRef.current) {
        
        // Grab the internal elements we want to hide
        const canvas = mountRef.current.querySelector('canvas'); // The stars
        const icons = mountRef.current.querySelector('.floating-icons-container'); // The floating images
        const glow = glowRef.current; // The flashlight

        // Helper to apply styles safely
        const setStyles = (opacity, bg) => {
          mountRef.current.style.background = bg;
          
          // Apply fade transition for smoothness
          [canvas, icons, glow].forEach(el => {
            if (el) {
              el.style.transition = 'opacity 0.5s ease'; // Smooth fade
              el.style.opacity = opacity;
            }
          });
        };

        // If scrolled past 100vh (1 viewport height)
        if (window.scrollY >= window.innerHeight) {
          // Turn everything OFF (Black BG, Opacity 0 for items)
          setStyles('0', '#000000');
        } else {
          // Turn everything ON (Default Gradient, Opacity 1)
          setStyles('1', ''); 
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const currentMount = mountRef.current;
    const currentGlow = glowRef.current;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.background = null; 

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 20; 

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // --- GRID CALCULATION ---
    const fovRadians = (camera.fov * Math.PI) / 180;
    const height = 2 * Math.tan(fovRadians / 2) * camera.position.z;
    const width = height * camera.aspect;

    // --- PARTICLE SYSTEM ---
    const particles = [];
    const gap = 0.5; 
    const cols = Math.ceil(width / gap) + 4;
    const rows = Math.ceil(height / gap) + 4;

    const particleGeometry = new THREE.CircleGeometry(0.075, 1); 
    const particleMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 }); 
    
    const startX = -(cols * gap) / 2;
    const startY = (rows * gap) / 2;

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        const x = startX + j * gap;
        const y = startY - i * gap;
        particle.position.set(x, y, 0);

        particle.userData = {
          initialX: x,
          initialY: y,
          vx: 0,
          vy: 0
        };
        scene.add(particle);
        particles.push(particle);
      }
    }

    // --- MOUSE & GLOW STATE ---
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(9999, 9999);
    const screenMouse = new THREE.Vector2(0, 0);
    const targetPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const mousePosition = new THREE.Vector3();

    let currentGlowSize = 0;
    let targetGlowSize = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;

    const onMouseMove = (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      screenMouse.x = event.clientX;
      screenMouse.y = event.clientY;

      const distMoved = Math.sqrt(
        Math.pow(event.clientX - lastMouseX, 2) + 
        Math.pow(event.clientY - lastMouseY, 2)
      );

      targetGlowSize = Math.min(distMoved * 5, 800); 

      lastMouseX = event.clientX;
      lastMouseY = event.clientY;
    };
    window.addEventListener('mousemove', onMouseMove);

    // --- ANIMATION LOOP ---
    let animationFrameId;
    const animate = () => {
      // Glow Physics
      targetGlowSize *= 0.9; 
      currentGlowSize += (targetGlowSize - currentGlowSize) * 0.1;

      if (currentGlow) {
        currentGlow.style.background = `
          radial-gradient(
            circle ${currentGlowSize+100}px at ${screenMouse.x}px ${screenMouse.y}px, 
            rgb(255, 145, 0), 
            transparent
          )
        `;
      }

      // Particle Physics
      raycaster.setFromCamera(mouse, camera);
      raycaster.ray.intersectPlane(targetPlane, mousePosition);

      particles.forEach(p => {
        const dx = mousePosition.x - p.position.x;
        const dy = mousePosition.y - p.position.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let forceX = 0;
        let forceY = 0;
        const radius = 5; 

        if (dist < radius) {
          const angle = Math.atan2(dy, dx);
          const force = (radius - dist) / radius;
          const repulsionStrength = 0.6; 
          forceX = -Math.cos(angle) * force * repulsionStrength;
          forceY = -Math.sin(angle) * force * repulsionStrength;
        }

        const springDx = p.userData.initialX - p.position.x;
        const springDy = p.userData.initialY - p.position.y;
        const springStrength = 0.15; 

        forceX += springDx * springStrength;
        forceY += springDy * springStrength;

        p.userData.vx += forceX;
        p.userData.vy += forceY;
        p.userData.vx *= 0.90;
        p.userData.vy *= 0.90;

        p.position.x += p.userData.vx;
        p.position.y += p.userData.vy;
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (currentMount) currentMount.removeChild(renderer.domElement);
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, []);

  return (
    <div ref={mountRef} className="antigravity-container">
      {/* 1. Kinetic Glow Layer */}
      <div ref={glowRef} className="glow-layer" />

      {/* 2. NEW: Floating Images Layer */}
      <div className="floating-icons-container">
        <img 
          src={bellImg} 
          className="floating-icon icon-bell" 
          alt="Bell Notification" 
        />
        <img 
          src={studentImg} 
          className="floating-icon icon-student" 
          alt="Student Character" 
        />
        <img 
          src={announcementImg} 
          className="floating-icon icon-announcement" 
          alt="Announcement Speaker" 
        />
      </div>
    </div>
  );
};

export default AntigravityScene;