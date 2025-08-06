// import React from 'react'
// import "../styles/About.css"
// import img from  "../assets/profile.jpg"
// function About() {
//   return (
//     <div className='about-wrapper'>
//     <h2 className='section-title'>About</h2>
//     <p className='section-intro'>
//       Hey there! I’m a full stack developer with a passion for creating clean, user-friendly interfaces.
//         I’ve got hands-on experience with HTML, CSS, JavaScript, Bootstrap and ReactJS.
//         Recently, I worked on real-time projects based on dental lab automation, which helped me sharpen my skills
//         in developing practical solutions for real-world challenges.
//     </p>  
//     <div className='about-main'>
//       <div className='about-left'>
//         <img src={img} height={500} width={400}alt="profile image"/>
//       </div>
//       <div className='about-right'>
//         <h3>FUll Stack Developer</h3>
//         <p className='intro-text'>
//           Hi, I’m Vishnu Vardhan, a passionate Full stack Developer currently pursuing my B.Tech in Computer Science and
//               Engineering, set to graduate in 2028. With a strong foundation in HTML, CSS, JavaScript, Bootstrap, and ReactJS, I thrive on
//               creating, engaging and user-friendly interfaces.
//         </p>
//         <div className='info-grid'>
//           <div className='info-item'>
//             <strong>Date of Birth :</strong>10/06/2006
//           </div>
//           <div className='info-item'>
//             <strong>Website :</strong>Check here
//           </div>
//           <div className='info-item'>
//             <strong>Phone :</strong>+91 8977887958
//           </div>
//           <div className='info-item'>
//             <strong>City :</strong>Godavarikhani
//           </div>
//           <div className='info-item'>
//             <strong>Age :</strong>19
//           </div>
//           <div className='info-item'>
//             <strong>Degree :</strong>B-tech Computer Science
//           </div>
//           <div className='info-item'>
//             <strong>Email :</strong>dandavishnuvardhan@gmail.com
//           </div>
//           <div className='info-item'>
//             <strong>Ready to work  :</strong>Yes
//           </div>
//         </div>
//         <p className='final-text'>I’ve worked on real-time projects including dental lab automation, which honed my ability to develop
//             practical solutions and enhance user experience. I’m always eager to learn and explore new technologies to improve my skills further.
// </p>
//       </div>
//     </div>
//     </div>
//   )
// }


// export default About
 
 
// import React from 'react';
// import "../styles/About.css";
// import img from "../assets/profile.jpg";

// function About() {
//   return (
//     <div className="about-wrapper">
//       <div className="container">
//         <h2 className="section-title">About</h2>

//         <p className="section-intro">
//           Hey there! I’m a full stack developer with a passion for creating clean, user-friendly interfaces.
//           I’ve got hands-on experience with HTML, CSS, JavaScript, Bootstrap, and ReactJS.
//           Recently, I worked on real-time projects based on dental lab automation, which helped me sharpen my skills
//           in developing practical solutions for real-world challenges.
//         </p>

//         <div className="about-main">
//           <div className="about-left">
//             <img src={img} alt="Profile" />
//           </div>

//           <div className="about-right">
//             <h3>Full Stack Developer</h3>

//             <p className="intro-text">
//               Hi, I’m Vishnu Vardhan, a passionate Full Stack Developer currently pursuing my B.Tech in Computer Science and
//               Engineering, set to graduate in 2028. With a strong foundation in HTML, CSS, JavaScript, Bootstrap, and ReactJS, 
//               I thrive on creating engaging and user-friendly interfaces.
//             </p>

//             <div className="info-grid">
//               <div className="info-item"><strong>Date of Birth:</strong> 10/06/2006</div>
//               <div className="info-item"><strong>Website:</strong> <a href="#">Check here</a></div>
//               <div className="info-item"><strong>Phone:</strong> +91 8977887958</div>
//               <div className="info-item"><strong>City:</strong> Godavarikhani</div>
//               <div className="info-item"><strong>Age:</strong> 19</div>
//               <div className="info-item"><strong>Degree:</strong> B.Tech Computer Science</div>
//               <div className="info-item"><strong>Email:</strong> dandavishnuvardhan@gmail.com</div>
//               <div className="info-item"><strong>Ready to work:</strong> Yes</div>
//             </div>

//             <p className="final-text">
//               I’ve worked on real-time projects including dental lab automation, which honed my ability to develop
//               practical solutions and enhance user experience. I’m always eager to learn and explore new technologies to improve my skills further.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default About;
import React, { useState } from 'react';
import "../styles/About.css";
import img from "../assets/profile.jpg";

function About() {
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`about-wrapper ${darkMode ? "dark" : "light"}`}>
      <div className="container">
        <div className="about-header">
          <h2 className="section-title">About</h2>
          
        </div>

        <p className="section-intro">
          Hey there! I’m a full stack developer with a passion for creating clean, user-friendly interfaces.
          I’ve got hands-on experience with HTML, CSS, JavaScript, Bootstrap, and ReactJS.
          Recently, I worked on real-time projects based on dental lab automation, which helped me sharpen my skills
          in developing practical solutions for real-world challenges.
        </p>

        <div className="about-main">
          <div className="about-left">
            <img src={img} alt="Profile" />
          </div>

          <div className="about-right">
            <h3>Full Stack Developer</h3>

            <p className="intro-text">
              Hi, I’m Vishnu Vardhan, a passionate Full Stack Developer currently pursuing my B.Tech in Computer Science and
              Engineering, set to graduate in 2028. With a strong foundation in HTML, CSS, JavaScript, Bootstrap, and ReactJS, 
              I thrive on creating engaging and user-friendly interfaces.
            </p>

            <div className="info-grid">
              <div className="info-item"><strong>Date of Birth:</strong> 10/06/2006</div>
              <div className="info-item"><strong>Website:</strong> <a href="#">Check here</a></div>
              <div className="info-item"><strong>Phone:</strong> +91 8977887958</div>
              <div className="info-item"><strong>City:</strong> Godavarikhani</div>
              <div className="info-item"><strong>Age:</strong> 19</div>
              <div className="info-item"><strong>Degree:</strong> B.Tech Computer Science</div>
              <div className="info-item"><strong>Email:</strong> dandavishnuvardhan@gmail.com</div>
              <div className="info-item"><strong>Ready to work:</strong> Yes</div>
            </div>

            <p className="final-text">
              I’ve worked on real-time projects including dental lab automation, which honed my ability to develop
              practical solutions and enhance user experience. I’m always eager to learn and explore new technologies to improve my skills further.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
