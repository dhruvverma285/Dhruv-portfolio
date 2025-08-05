import React from 'react';
import '../App.css';
import erpImg from '../assets/img/OIP.jpg';
import schoolImg from '../assets/img/smp.jpg';
import healthImg from '../assets/img/hss.jpg';
import transferImg from '../assets/img/rft.jpg';

const projects = [
  {
    title: 'ERP Portal',
    description: 'Developed a complete ERP system using the MERN stack to manage HR, Admin, and Employee workflows at Merakii Group. Includes login, role-based access, and internal API integrations.',
    image: erpImg,
  },
  {
    title: 'School Management Portal',
    description: 'Created a Django-based portal to handle student records, staff management, and academic data. Designed intuitive admin panels and streamlined school operations.',
    image: schoolImg,
  },
  {
    title: 'Health Screening System',
    description: 'Built a health analysis tool using Python and ML algorithms like CNN, KNN, and Random Forest. Enables efficient health assessments and reporting for medical professionals.',
    image: healthImg,
  },
  {
    title: 'Realtime File Transfer',
    description: 'Designed a live file-sharing platform using Django Channels (WebSockets). Features instant file exchange with a user-friendly frontend built using HTML/CSS.',
    image: transferImg,
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio-section" id="portfolio">
      <h2 className="section-title">My Projects</h2>
      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <div className="portfolio-item" key={index}>
            <img src={project.image} alt={project.title} className="portfolio-img" />
            <div className="portfolio-overlay">
              <h4>{project.title}</h4>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
