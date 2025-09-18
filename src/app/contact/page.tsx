"use client";

import React from "react";

const ContactPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Navbar */}
      <header className="w-full shadow-sm bg-white">
        <nav className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold text-blue-600">MyPortfolio</h1>
          <ul className="flex gap-6 text-gray-700 font-medium">
            <li><a href="/" className="hover:text-blue-600 transition">Home</a></li>
            <li><a href="/about" className="hover:text-blue-600 transition">About</a></li>
            <li><a href="/contact" className="hover:text-blue-600 transition">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Contact Section */}
      <section className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="max-w-lg w-full bg-white rounded-xl shadow-md p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">Contact Me</h2>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
