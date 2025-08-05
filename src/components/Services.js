import React from 'react';
import { FaCode, FaDatabase, FaBrain } from 'react-icons/fa';
import '../App.css';

const serviceList = [
  {
    title: 'MERN Stack Development',
    description: (
      <>
        Built scalable full-stack applications using React.js, Node.js, Express, and MongoDB. <br />
        <strong>Example:</strong> ERP Portal at Merakii Group to manage HR and internal workflows.
      </>
    ),
    icon: <FaCode />,
  },
  {
    title: 'Backend & API Integration',
    description: (
      <>
        Designed secure RESTful APIs and handled backend logic including user authentication and routing. <br />
        <strong>Example:</strong> Login & access control system in ERP Portal using Express.js & MongoDB.
      </>
    ),
    icon: <FaDatabase />,
  },
  {
    title: 'Python & ML Projects',
    description: (
      <>
        Developed intelligent systems using Python, NumPy, Pandas, and ML models like CNN, KNN, and Random Forest. <br />
        <strong>Example:</strong> Health Screening System for automated health analysis and reporting.
      </>
    ),
    icon: <FaBrain />,
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <h2 className="heading">My Services</h2>
      <div className="services-container">
        {serviceList.map((service, index) => (
          <div className="service-box" key={index}>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
