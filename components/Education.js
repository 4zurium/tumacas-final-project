import React from 'react';

const Education = () => {
  return (
    <section id="education" className="my-20">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">

        <h2 className="text-3xl font-bold text-blue-300">Education</h2>

        <div className="mt-6 bg-gray-800 p-6 rounded-xl transition hover:bg-gray-700 hover:shadow-xl">
          <h3 className="text-xl font-semibold">
            University of the Cordilleras
          </h3>
          <p className="text-gray-400">
            Bachelor of Science in Information Technology (Network and Security)
          </p>
        </div>

      </div>
    </section>
  );
};

export default Education;