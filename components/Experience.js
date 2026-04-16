import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="my-20">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">

        <h2 className="text-3xl font-bold text-blue-300">Projects</h2>

        <div className="mt-8 space-y-6">

          <div className="bg-gray-800 p-6 rounded-xl transition hover:bg-gray-700 hover:scale-105 hover:shadow-xl">
            <h3 className="text-xl font-semibold">Java Banking System</h3>
            <p className="text-gray-400 mt-2">
              Developed a banking system handling deposits, withdrawals, and exception handling using Java.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl transition hover:bg-gray-700 hover:scale-105 hover:shadow-xl">
            <h3 className="text-xl font-semibold">Network Configuration Lab</h3>
            <p className="text-gray-400 mt-2">
              Configured routers, subnetting, and routing using Cisco Packet Tracer.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;