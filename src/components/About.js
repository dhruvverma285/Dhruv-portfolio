import React, { useState } from 'react';
import '../App.css';
import profileImage from '../assets/img/d2.jpg';

const About = () => {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Profile Image */}
        <div className="about-img">
          <img src={profileImage} alt="Dhruv Verma" className="profile-photo" />
        </div>

        {/* About Content */}
        <div className="about-details">
          <h3 className="highlight-text">About Me</h3>
          <h1 className="experience-title">MERN Stack & Python Developer</h1>
          <p className="about-text">
            I’m Dhruv Verma, a Computer Science graduate with internship experience in MERN stack development and Python programming. 
            Passionate about building scalable full-stack applications, creating clean UIs, and solving real-world problems through code. 
            I have contributed to ERP systems, school portals, and machine learning health tools.
          </p>

          {/* Tabs */}
          <div className="tab-buttons">
            <button className={activeTab === 'skills' ? 'active' : ''} onClick={() => setActiveTab('skills')}>Main Skills</button>
            <button className={activeTab === 'awards' ? 'active' : ''} onClick={() => setActiveTab('awards')}>Awards</button>
            <button className={activeTab === 'education' ? 'active' : ''} onClick={() => setActiveTab('education')}>Education</button>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'skills' && (
              <>
                <p><strong>React.js, Tailwind CSS</strong><br /><span>Built responsive UIs and reusable components.</span></p>
                <p><strong>Node.js, Express.js, MongoDB</strong><br /><span>Developed scalable backend APIs and user authentication systems.</span></p>
                <p><strong>Python (NumPy, Pandas)</strong><br /><span>Worked on data analysis and ML-based health projects.</span></p>
              </>
            )}
            {activeTab === 'awards' && (
              <p>No awards listed yet, but actively working on impactful projects and certifications.</p>
            )}
            {activeTab === 'education' && (
              <>
                <p><strong>IMS Engineering College, Ghaziabad</strong><br />
                  B.Tech in Computer Science & Engineering (2019–2023) <br />
                  CGPA: 7.61/10
                </p>
                <p><strong>SVM Inter College, Moradabad</strong><br />
                  12th (PCM), 2016–2018 – 84.4%
                </p>
              </>
            )}
          </div>

          
        </div>
      </div>
    </section>
  );
};

export default About;
