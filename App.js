import React from 'react';
import './index.css';


import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white min-h-screen font-sans">

      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-5 bg-gray-900/80 backdrop-blur sticky top-0 z-50">
        <h1 className="text-xl font-bold text-blue-400">Tumacas.dev</h1>

        <nav className="space-x-6 text-sm">
          {["about", "skills", "education", "experience", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="relative group capitalize"
            >
              <span className="group-hover:text-blue-400 transition duration-300">
                {item}
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>
      </header>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600">

        <div className="w-40 h-40 mb-6">
         <img
  src="/profile.jpg"
  alt="Profile"
  className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-xl"
/>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold">
          Ralph Laurence Tumacas
        </h2>

        <p className="mt-4 text-lg md:text-xl">
          IT Student • Junior Web Developer • Network Security
        </p>

        <p className="mt-2 text-sm text-gray-200">
          Passionate about building systems and solving real-world problems.
        </p>

      </section>

      {/* CONTENT */}
      <main className="max-w-5xl mx-auto px-6">
        <AboutMe />
        <Skills />
        <Education />
        <Experience />
        <Contact />
      </main>

    </div>
  );
}

export default App;