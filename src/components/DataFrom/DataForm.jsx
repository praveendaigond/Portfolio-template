import { useState } from 'react';
import './DataForm.css';

const DataForm = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    github: '',
    linkedin: '',
    twitter: '',
    
    // About Stats
    yearsExperience: '',
    projectsCompleted: '',
    happyClients: '',
    
    // Projects (array of 6)
    projects: [
      { title: '', description: '', tech: '', emoji: '🛒' },
      { title: '', description: '', tech: '', emoji: '📱' },
      { title: '', description: '', tech: '', emoji: '✅' },
      { title: '', description: '', tech: '', emoji: '💼' },
      { title: '', description: '', tech: '', emoji: '🌤️' },
      { title: '', description: '', tech: '', emoji: '📝' }
    ],
    
    // Skills
    skills: {
      frontend: [
        { name: 'React', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'TypeScript', level: 80 },
        { name: 'Tailwind CSS', level: 85 }
      ],
      backend: [
        { name: 'Node.js', level: 85 },
        { name: 'Express', level: 80 },
        { name: 'MongoDB', level: 75 },
        { name: 'PostgreSQL', level: 70 },
        { name: 'REST APIs', level: 90 }
      ],
      tools: [
        { name: 'Git/GitHub', level: 90 },
        { name: 'Docker', level: 65 },
        { name: 'AWS', level: 60 },
        { name: 'Figma', level: 75 },
        { name: 'Agile/Scrum', level: 80 }
      ]
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleProjectChange = (index, field, value) => {
    const updatedProjects = [...formData.projects];
    updatedProjects[index][field] = value;
    setFormData({ ...formData, projects: updatedProjects });
  };

  const handleSkillChange = (category, index, field, value) => {
    const updatedSkills = { ...formData.skills };
    updatedSkills[category][index][field] = value;
    setFormData({ ...formData, skills: updatedSkills });
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="form-step">
            <h2>Personal Information</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your Name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Professional Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Full Stack Developer"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (346) 567-8900"
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Current Location"
                />
              </div>
              <div className="form-group full-width">
                <label>Bio / About You *</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="Tell us about yourself, your passion, and experience..."
                  rows="4"
                  required
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="form-step">
            <h2>Social Links & Statistics</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>GitHub URL</label>
                <input
                  type="url"
                  name="github"
                  value={formData.github}
                  onChange={handleInputChange}
                  placeholder="https://github.com/yourusername"
                />
              </div>
              <div className="form-group">
                <label>LinkedIn URL</label>
                <input
                  type="url"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  placeholder="https://linkedin.com/in/yourusername"
                />
              </div>
              <div className="form-group">
                <label>Twitter URL</label>
                <input
                  type="url"
                  name="twitter"
                  value={formData.twitter}
                  onChange={handleInputChange}
                  placeholder="https://twitter.com/yourusername"
                />
              </div>
              <div className="form-group">
                <label>Years of Experience</label>
                <input
                  type="number"
                  name="yearsExperience"
                  value={formData.yearsExperience}
                  onChange={handleInputChange}
                  placeholder="5"
                />
              </div>
              <div className="form-group">
                <label>Projects Completed</label>
                <input
                  type="number"
                  name="projectsCompleted"
                  value={formData.projectsCompleted}
                  onChange={handleInputChange}
                  placeholder="50"
                />
              </div>
              <div className="form-group">
                <label>Happy Clients</label>
                <input
                  type="number"
                  name="happyClients"
                  value={formData.happyClients}
                  onChange={handleInputChange}
                  placeholder="30"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="form-step">
            <h2>Your Projects</h2>
            <p className="step-description">Add up to 6 of your best projects</p>
            {formData.projects.map((project, index) => (
              <div key={index} className="project-form-item">
                <h3>Project {index + 1}</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Project Title</label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                      placeholder="E-Commerce Platform"
                    />
                  </div>
                  <div className="form-group">
                    <label>Emoji</label>
                    <input
                      type="text"
                      value={project.emoji}
                      onChange={(e) => handleProjectChange(index, 'emoji', e.target.value)}
                      placeholder="🛒"
                      maxLength="2"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Description</label>
                    <textarea
                      value={project.description}
                      onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                      placeholder="A full-stack e-commerce solution..."
                      rows="2"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Technologies (comma-separated)</label>
                    <input
                      type="text"
                      value={project.tech}
                      onChange={(e) => handleProjectChange(index, 'tech', e.target.value)}
                      placeholder="React, Node.js, MongoDB, Stripe"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 4:
        return (
          <div className="form-step">
            <h2>Your Skills</h2>
            <p className="step-description">Rate your proficiency (0-100%)</p>
            
            <div className="skills-section">
              <h3>Frontend Skills</h3>
              {formData.skills.frontend.map((skill, index) => (
                <div key={index} className="skill-form-item">
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => handleSkillChange('frontend', index, 'name', e.target.value)}
                    placeholder="Skill name"
                  />
                  <input
                    type="number"
                    value={skill.level}
                    onChange={(e) => handleSkillChange('frontend', index, 'level', parseInt(e.target.value))}
                    min="0"
                    max="100"
                    placeholder="90"
                  />
                </div>
              ))}
            </div>

            <div className="skills-section">
              <h3>Backend Skills</h3>
              {formData.skills.backend.map((skill, index) => (
                <div key={index} className="skill-form-item">
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => handleSkillChange('backend', index, 'name', e.target.value)}
                    placeholder="Skill name"
                  />
                  <input
                    type="number"
                    value={skill.level}
                    onChange={(e) => handleSkillChange('backend', index, 'level', parseInt(e.target.value))}
                    min="0"
                    max="100"
                    placeholder="85"
                  />
                </div>
              ))}
            </div>

            <div className="skills-section">
              <h3>Tools & Others</h3>
              {formData.skills.tools.map((skill, index) => (
                <div key={index} className="skill-form-item">
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => handleSkillChange('tools', index, 'name', e.target.value)}
                    placeholder="Skill name"
                  />
                  <input
                    type="number"
                    value={skill.level}
                    onChange={(e) => handleSkillChange('tools', index, 'level', parseInt(e.target.value))}
                    min="0"
                    max="100"
                    placeholder="90"
                  />
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="data-form-container">
      <div className="data-form">
        <div className="form-header">
          <h1>Create Your Portfolio</h1>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${(step / 4) * 100}%` }}></div>
          </div>
          <p className="step-indicator">Step {step} of 4</p>
        </div>

        <form onSubmit={handleSubmit}>
          {renderStep()}

          <div className="form-actions">
            {step > 1 && (
              <button type="button" onClick={handlePrevious} className="btn-secondary">
                Previous
              </button>
            )}
            {step < 4 ? (
              <button type="button" onClick={handleNext} className="btn-primary">
                Next
              </button>
            ) : (
              <button type="submit" className="btn-primary">
                Generate Portfolio
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default DataForm;