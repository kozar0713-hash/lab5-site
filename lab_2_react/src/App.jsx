import { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hour = new Date().getHours();
    setTheme(hour >= 7 && hour < 21 ? 'light' : 'dark');
  }, []);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-end mb-4">
          <button onClick={toggleTheme} className="px-4 py-2 rounded-full bg-blue-600 text-white text-sm">
            {theme === 'light' ? '🌙 Нічний' : '☀️ Денний'}
          </button>
        </div>
        <Header />
        <main className="space-y-6">
          <About />
          <Experience />
          <Education />
          <Skills />
          <Reviews />
          <Contacts />
        </main>
        <Footer />
      </div>
      <ContactForm />
    </div>
  );
}

export default App;