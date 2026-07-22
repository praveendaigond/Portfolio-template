import { useState, useRef } from 'react'
import html2pdf from 'html2pdf.js'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import DataForm from './components/DataFrom/DataForm'
import './App.css'

function App() {
  const [userData, setUserData] = useState(null);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const portfolioRef = useRef(null);

  const handleFormSubmit = (data) => {
    setUserData(data);
    setShowPortfolio(true);
  };

  const handleDownloadPDF = () => {
    const element = portfolioRef.current;
    const opt = {
      margin: 10,
      filename: `${userData?.name || 'portfolio'}_resume.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    html2pdf().set(opt).from(element).save();
  };

  if (!showPortfolio) {
    return <DataForm onSubmit={handleFormSubmit} />;
  }

  return (
    <div className="app" ref={portfolioRef}>
      <Header onDownloadPDF={handleDownloadPDF} />
      <Hero userData={userData} />
      <About userData={userData} />
      <Projects userData={userData} />
      <Contact userData={userData} />
      <Footer userData={userData} />
    </div>
  )
}

export default App