import React from 'react';

const AboutMe = () => {
  return (
    <section id="about" className="my-20">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 transition hover:bg-white/20 hover:shadow-2xl">

        <h2 className="text-3xl font-bold text-blue-300">About Me</h2>

        <p className="mt-4 text-gray-200">
          I am Ralph Laurence Tumacas, an Information Technology student at the University of the Cordilleras,
          specializing in Network and Security. I am passionate about developing efficient systems and improving
          my skills in web development and networking technologies.
        </p>

      </div>
    </section>
  );
};

export default AboutMe;