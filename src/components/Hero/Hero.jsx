import './Hero.css';

const Hero = ({ userData }) => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{userData.name || 'Your Name'}</span>
          </h1>
          <h2 className="hero-subtitle">{userData.title || 'Full Stack Developer'}</h2>
          <p className="hero-description">
            {userData.bio || 'I create beautiful, responsive websites and web applications with modern technologies. Passionate about clean code and great user experiences.'}
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
              View My Work
            </button>
            <button className="btn btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              Contact Me
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#667eea" d="M47.1,-57.1C59.9,-45.8,68.5,-29.2,71.4,-11.8C74.3,5.7,71.5,24,62.3,38.7C53.1,53.4,37.5,64.5,20.2,69.2C2.9,73.9,-16.1,72.2,-32.6,65.1C-49.1,58,-63.1,45.5,-69.8,29.6C-76.5,13.7,-75.9,-5.6,-69.4,-22.1C-62.9,-38.6,-50.5,-52.3,-36.3,-63.2C-22.1,-74.1,-6.1,-82.2,8.1,-81.9C22.3,-81.6,34.3,-68.4,47.1,-57.1Z" transform="translate(100 100)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;