import React, { useEffect, useRef, useState } from 'react';
import '../styles/Home.css';
import profileImg from '../assets/profile.jpg'
import { Link } from 'react-router-dom';

export default function Home() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);
useEffect(() => {
  if (!vantaEffect && window.VANTA && window.THREE && vantaRef.current) {
    const effect = window.VANTA.CLOUDS2({
       el: vantaRef.current,
       
         mouseControls: true,
       touchControls: true,
      gyroControls: false,
       minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
  scaleMobile: 1.00,
  backgroundColor:
0x7192f,
backgroundAlpha:
1,
color1:
0xff0000,
color2:0xd1ff

  
      });

    setVantaEffect(effect);
  }

  return () => {
    if (vantaEffect) vantaEffect.destroy();
  };
 
},[vantaEffect]);
  return (
    <div ref={vantaRef} className="home-vanta">
      <div className="home-content">
        <div className="text-section">
          <h1>Hello, I'm <span className="highlight">Vishnu vardhan</span></h1>
          <h2>II year B-tech Student from AIML Department | Mallareddy university</h2>
          <p>
            I build responsive and interactive web applications using 
	modern frontend technologies.
            </p>Vishnu Vardhan Danda


<br/><br/><Link to="/resume" className="resume-button">View Resume</Link>
        </div>
        <div className="image-section">
          <img src={profileImg} alt="Profile" />
        </div>
      </div>
    </div> );
}
    