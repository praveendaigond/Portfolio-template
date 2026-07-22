import './About.css';

const About = ({ userData }) => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-image">
            <div className="about-placeholder">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="#764ba2" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.8C64.8,56.4,53.8,69,40.5,76.1C27.2,83.2,11.6,84.8,-3.7,91.3C-19,97.8,-38,109.2,-53.1,104.4C-68.2,99.6,-79.4,78.6,-85.8,57.1C-92.2,35.6,-93.8,13.6,-90.1,-6.9C-86.4,-27.4,-77.4,-46.4,-64.8,-59.1C-52.2,-71.8,-36,-78.2,-20.3,-81.6C-4.6,-85,10.6,-85.4,24.7,-79.8C38.8,-74.2,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
              </svg>
            </div>
          </div>
          <div className="about-text">
            <p>
              {userData.bio || "I'm a passionate developer with expertise in building modern web applications. With a strong foundation in both frontend and backend technologies, I love creating seamless digital experiences."}
            </p>
            <p>
              My journey in web development started several years ago, and I've been 
              constantly learning and evolving with the latest technologies. I believe in 
              writing clean, maintainable code and creating user-centered designs.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h3>{userData.yearsExperience || '5'}+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h3>{userData.projectsCompleted || '50'}+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h3>{userData.happyClients || '30'}+</h3>
                <p>Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;