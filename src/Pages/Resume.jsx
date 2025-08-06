import React from 'react';
import '../styles/Resume.css';

function Resume() {
  
  return (
    <div className="resume-page">
      <h1 className="name">Vishnu Vardhan</h1>
      <p className="location">Godavarikhani</p>
      <p className="contact">
        📞 +91 8977887958| ✉️ dandavishnuvardhan@gmail.com | 
        <a href="http://localhost:5173/portfolio" target="_blank">Portfolio</a> | 
        <a href="http://linkedin.com/in/danda-vishnu-vardhan-8b3654377/" target="_blank">LinkedIn</a>
      </p>
      <section>
  <h2>Objective</h2>
  <p>
    A dedicated computer science engineering graduate with a strong academic background.  
    Passionate about designing, implementing, and securing software solutions.
  </p>
</section>
<section>
  <h2>Education</h2>
  <ul>
    <li><strong>B.Tech - AI/ML</strong> | MRUH | 2024–2028 | CGPA: 9.0</li>
    <li><strong>Intermediate</strong> | sri chaitanya | 2022–2024|89%</li>
    <li><strong>SSC</strong> | sri chaitanya | 2021–2022 | CGPA: 9.5</li>
  </ul>
</section>
<section>
  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Languages:</strong> C, MySQL, JavaScript</li>
    <li><strong>Frameworks & Tech:</strong> HTML, CSS, JQuery, Bootstrap</li>
    <li><strong>Tools:</strong> Git, VS Code, Canva</li>
    <li><strong>Others:</strong> DBMS, Communication, Leadership, Teamwork</li>
  </ul>
</section>

<section>
  <h2>Projects</h2>

  <div className="project">
    <h3>🦷 Real-Time Dental Labs Automation Software</h3>
    <p>Role: Frontend Developer | Mar 2024 – July 2024</p>
    <ul>
      <li>Developed a web app to manage dental business operations, doctor orders, etc.</li>
      <li><strong>Tech Stack:</strong> HTML, CSS, JS, jQuery, Bootstrap, Node.js</li>
      
  
    </ul>
  </div>

  <div className="project">
    <h3>🌐 Personal Portfolio Website</h3>
    <ul>
      <li>Responsive portfolio highlighting skills, resume, projects, and certifications.</li>
      <li><strong>Tech Stack:</strong>🌐 HTML, 🎨CSS,⚙️ JS,⚛️  React</li>
    </ul>
  </div>
</section>
<section>
  <h2>Research Projects</h2>
  <ul>
    <li><strong> 💰 Expense Tracker App:</strong> Gmail integration, regex proc</li>
    <li><strong> 🌿 AgriConnect:</strong> AI voice input, ML price prediction,</li>
    <li><strong> 🚈 Smart Ticket Route Finder:</strong> Suggests alternate bus</li>
  </ul>
</section>
<section>
  <h2>Certifications & Workshops</h2>
  <ul>
    <li>💡  Generative AI for Programming - MRUH Workshop</li>
    <li>📄  ReactJS Complete Course - Infosys</li>
    <li>⚙️  Real-Time Project Certification - BDLABS</li>
    <li>🏭   IR4.0 Foundation - TechSaksham</li>
  </ul>
</section>
<section>
  <h2>Extra Curricular Activities</h2>
  <ul>
    <li><strong>🤝 Placement Cell Student Coordinator:</strong> Managed p</li>
    <li><strong>🧑‍🏫 Class Representative:</strong> Bridged communication</li>
  </ul>
</section>

    </div>
  );
}

export default Resume;
