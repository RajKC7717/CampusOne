// import React, { useEffect, useRef } from 'react';
// import * as THREE from 'three';

// const AntigravityScene = () => {
//   const mountRef = useRef(null);

//   useEffect(() => {
//     const currentMount = mountRef.current;

//     // --- SCENE SETUP ---
//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color(0xffffff); // White background

//     const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
//     // Move camera back to see the field
//     camera.position.z = 20; 

//     const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//     currentMount.appendChild(renderer.domElement);

//     // --- CALCULATE SCREEN BOUNDS IN 3D UNITS ---
//     // This math calculates the visible width/height at the depth where Z = 0
//     const fovRadians = (camera.fov * Math.PI) / 180;
//     const height = 2 * Math.tan(fovRadians / 2) * camera.position.z;
//     const width = height * camera.aspect;

//     // --- PARTICLE SYSTEM ---
//     const particles = [];
//     const gap = 1; // Distance between dots (Increase this if animation lags)
    
//     // Calculate how many rows/cols we need to fill the screen
//     // We add a buffer (+4) so the grid bleeds off the edges slightly
//     const cols = Math.ceil(width / gap) + 4;
//     const rows = Math.ceil(height / gap) + 4;

//     const particleGeometry = new THREE.CircleGeometry(0.12, 8); // Slightly smaller dots for elegance
//     const particleMaterial = new THREE.MeshBasicMaterial({ color: 0xbdc1c6 }); // Light grey

//     const startX = -(cols * gap) / 2;
//     const startY = (rows * gap) / 2;

//     for (let i = 0; i < rows; i++) {
//       for (let j = 0; j < cols; j++) {
//         const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        
//         // Position grid
//         const x = startX + j * gap;
//         const y = startY - i * gap;
//         particle.position.set(x, y, 0);

//         // Physics Data
//         particle.userData = {
//           initialX: x,
//           initialY: y,
//           vx: 0,
//           vy: 0
//         };

//         scene.add(particle);
//         particles.push(particle);
//       }
//     }

//     // --- INTERACTION ---
//     const raycaster = new THREE.Raycaster();
//     const mouse = new THREE.Vector2(9999, 9999);
//     const targetPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
//     const mousePosition = new THREE.Vector3();

//     const onMouseMove = (event) => {
//       mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
//       mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
//     };
//     window.addEventListener('mousemove', onMouseMove);

//     // --- ANIMATION LOOP ---
//     let animationFrameId;
//     const animate = () => {
//       // 1. Mouse Position in 3D
//       raycaster.setFromCamera(mouse, camera);
//       raycaster.ray.intersectPlane(targetPlane, mousePosition);

//       // 2. Physics Loop
//       particles.forEach(p => {
//         // Distance calc
//         const dx = mousePosition.x - p.position.x;
//         const dy = mousePosition.y - p.position.y;
//         const dist = Math.sqrt(dx * dx + dy * dy);

//         // Force 1: Repulsion (Mouse)
//         let forceX = 0;
//         let forceY = 0;
//         const radius = 5; // Interaction radius

//         if (dist < radius) {
//           const angle = Math.atan2(dy, dx);
//           const force = (radius - dist) / radius;
//           // Increased repulsion strength for a "snappier" feel
//           const repulsionStrength = 0.6; 
//           forceX = -Math.cos(angle) * force * repulsionStrength;
//           forceY = -Math.sin(angle) * force * repulsionStrength;
//         }

//         // Force 2: Spring (Return to grid)
//         const springDx = p.userData.initialX - p.position.x;
//         const springDy = p.userData.initialY - p.position.y;
//         const springStrength = 0.15; // Higher = stiffer spring (faster return)

//         forceX += springDx * springStrength;
//         forceY += springDy * springStrength;

//         // Apply
//         p.userData.vx += forceX;
//         p.userData.vy += forceY;
        
//         // Friction
//         p.userData.vx *= 0.90;
//         p.userData.vy *= 0.90;

//         p.position.x += p.userData.vx;
//         p.position.y += p.userData.vy;
//       });

//       renderer.render(scene, camera);
//       animationFrameId = requestAnimationFrame(animate);
//     };
//     animate();

//     // --- RESIZE ---
//     const handleResize = () => {
//       camera.aspect = window.innerWidth / window.innerHeight;
//       camera.updateProjectionMatrix();
//       renderer.setSize(window.innerWidth, window.innerHeight);
      
//       // Note: In a production app, we would want to re-calculate 
//       // the grid size here, but for now we just resize the view.
//     };
//     window.addEventListener('resize', handleResize);

//     return () => {
//       window.removeEventListener('resize', handleResize);
//       window.removeEventListener('mousemove', onMouseMove);
//       cancelAnimationFrame(animationFrameId);
//       if (currentMount) currentMount.removeChild(renderer.domElement);
//       particleGeometry.dispose();
//       particleMaterial.dispose();
//     };
//   }, []);

//   return (
//     <div 
//       ref={mountRef} 
//       style={{ 
//         width: '100vw', 
//         height: '100vh', 
//         position: 'fixed', 
//         top: 0, 
//         left: 0, 
//         zIndex: -1 
//       }} 
//     />
//   );
// };

// export default AntigravityScene;