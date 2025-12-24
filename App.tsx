import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import CityLeaderboard from './components/CityLeaderboard';
import HowItWorks from './components/HowItWorks';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        const password = window.prompt("Enter Admin Password:");
        // Updated password to '1carl' as requested
        if (password === "1carl") {
          setIsAdminOpen(true);
        } else {
          alert("Unauthorized access.");
          window.location.hash = '';
        }
      } else {
        setIsAdminOpen(false);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Check on initial load
    if (window.location.hash === '#admin') handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const closeAdmin = () => {
    setIsAdminOpen(false);
    window.location.hash = '';
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500 selection:text-black font-sans">
      {isAdminOpen && <AdminDashboard onClose={closeAdmin} />}
      
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <CityLeaderboard />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;