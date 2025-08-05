import React from 'react';
import heroImage from '../assets/img/d3.jpg.jpeg';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import '../App.css';

const Home = () => {
  return (
    <section className="home" id="home" aria-label="Hero Section">
      <div className="home-content">
        <div className="text-content">
          <h3>Hello, I'm</h3>
          <h1>Dhruv Verma</h1>
          <h4 className="animated-text">Full Stack Developer | MERN | Python</h4>
          <p className="bio">
            B.Tech CSE graduate with hands-on experience in MERN stack and Python development.
            Skilled in building responsive web applications, scalable APIs, and intuitive UIs.
            Passionate about solving real-world problems with clean, efficient code.
          </p>

          <div className="social-icons">
            <a href="https://www.linkedin.com/in/dhruv-verma-682541191/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/dhruvverma285" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="mailto:Dhruvv477@gmail.com"><FaEnvelope /></a>
          </div>

          <a href="#contact" className="btn hire-btn">Hire Me</a>
        </div>

        <div className="hero-image">
          <img src={heroImage} alt="Dhruv Verma, MERN Stack Developer" />
        </div>
      </div>
    </section>
  );
};

export default Home;
