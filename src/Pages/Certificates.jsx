import React from "react";
import "../styles/Certificates.css";
import cert1 from "../assets/cert1.png";
import cert2 from "../assets/cert2.png";
import cert3 from "../assets/cert3.png";
import cert4 from "../assets/cert4.png";

const certificateData = [
  { id: 1, title: "ReactJS Complete Course - Amazon", image: cert3 },
  { id: 2, title: "c++ Complete Course- Microsoft", image: cert2 },
  { id: 3, title: "Python Complete Course-Google", image: cert1 },
  { id: 4, title: "ReactJs-Udemy", image: cert4 },
];
function Certificates() {
  return (
    <div className="certificates-container">
      <h2 className="certificates-title">My Certificates</h2>
      <p className="certificates-subtext">
        Here are some of the certificates I’ve earned through workshops, online courses, and hands-on trainings.
      </p>

      <div className="certificates-grid">
        {certificateData.map((cert) => (
          <div key={cert.id} className="certificate-card">
            <img src={cert.image} alt={cert.title} />
            <h4>{cert.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificates;