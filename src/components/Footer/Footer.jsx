import './Footer.css';

const Footer = ({ userData }) => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>&copy; 2025 {userData.name || 'Your Name'}. All rights reserved.</p>
          <p className="footer-tagline">Built with ❤️ using React & Vite</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;