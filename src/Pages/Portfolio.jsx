import React, { useState } from "react";
import "../styles/Portfolio.css";
import project1 from "../assets/project1.jpeg";
import project2 from "../assets/project2.jpeg";
import project3 from "../assets/project3.jpg";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.jpg";
import project6 from "../assets/project6.jpg";

const projects = [
  { id: 1, title: "E-commerce", image: project1, category: "E-commerce" },
  { id: 2, title: "Web Design Page", image: project2, category: "UI Pages" },
  { id: 3, title: "Clothes Store", image: project3, category: "E-commerce" },
  { id: 4, title: "Card Generator", image: project4, category: "Task design" },
  { id: 5, title: "Web Design UI", image: project5, category: "web design" },
  { id: 6, title: "Task Creator", image: project6, category: "Task design" },
];

const categories = ["All", "E-commerce","UI Pages", "Task design"];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="portfolio-page">
      <h2 className="portfolio-heading">My Portfolio</h2>
      <p className="portfolio-subheading">
        Explore some of the projects I've worked on. Each one reflects creativity, problem-solving, and skills.
      </p>

      <div className="portfolio-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${activeCategory === category ? "active" : ""}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {filteredProjects.map((project) => (
          <div className="project-card" key={project.id}>
            <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h4>{project.title}</h4>
              <span>{project.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
