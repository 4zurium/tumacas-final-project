import React, { useState } from 'react';

const Contact = () => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) {
      alert("Please enter your name");
    } else {
      alert("Message sent!");
    }
  };

  return (
    <section id="contact" className="my-20">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">

        <h2 className="text-3xl font-bold text-blue-300">Contact</h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 max-w-md">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

         

        </form>

      </div>
    </section>
  );
};

export default Contact;