 import React, { useState } from "react";
import "../styles/Skills.css";

const skillsData = [
  { name: "HTML", percentage: 95 },
  { name: "CSS", percentage: 90 },
  { name: "JavaScript", percentage: 85 },
  { name: "Bootstrap", percentage: 90 },
  { name: "ReactJS", percentage: 85 },
  { name: "C++", percentage: 55 },
  { name: "Python", percentage: 70 },
  { name: "java", percentage: 20 },
  { name: "MySQL", percentage: 80 },
  { name: "Git & GitHub", percentage: 60 },
  { name: "Canva", percentage: 65 },
];

function Skills() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className="skills-wrapper">
      <div className={`skills-container ${darkMode ? "dark" : "light"}`}>
        <div className="skills-header">
          <h2 className="skills-title">My Skills</h2>
          <button className="theme-toggle" onClick={toggleTheme}>
            {darkMode ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
        <p className="skills-intro">
          Below are the technologies and tools I'm proficient in, along with an
          estimate of my confidence in each.
        </p>

        <div className="skills-list">
          {skillsData.map((skill, index) => (
            <div className="skill-item" key={index}>
              <div className="skill-header">
                <span>{skill.name}</span>
                <span>{skill.percentage}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;
