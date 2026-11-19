import { useState, useEffect } from 'react';
import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('light');

  // Автоматичне визначення теми за часом доби (07:00–21:00 — світла, інакше — темна)
  useEffect(() => {
    const hours = new Date().getHours();
    if (hours >= 7 && hours < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col justify-between font-sans transition-colors duration-300">
        <div>
          <Header theme={theme} toggleTheme={toggleTheme} />
          <main className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <Experience />
            <Education />
            <Reviews />
          </main>
        </div>
        <ContactForm />
        <Footer />
      </div>
    </div>
  );
}

export default App;