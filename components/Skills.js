import React from 'react';

const Skills = () => {
  const skills = [
    "Java",
    "React JS",
    "Tailwind CSS",
    "Cisco Networking",
    "Visual Studio Code"
  ];

  return (
    <section id="skills" className="my-20">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">

        <h2 className="text-3xl font-bold text-blue-300">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-6 rounded-xl text-center backdrop-blur-md border border-white/10 transition duration-300 hover:scale-110 hover:shadow-xl"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;