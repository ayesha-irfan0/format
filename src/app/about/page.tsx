"use client";

import React from "react";
import Image from "next/image";

const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-white text-gray-800 flex flex-col">
      {/* Navbar */}
      <header className="w-full shadow-sm bg-gray-50">
        <nav className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold text-blue-600">MyPortfolio</h1>
          <ul className="flex gap-6 text-gray-700 font-medium">
            <li><a href="/" className="hover:text-blue-600 transition">Home</a></li>
            <li><a href="/about" className="hover:text-blue-600 transition">About</a></li>
            <li><a href="/contact" className="hover:text-blue-600 transition">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* About Section */}
      <section className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/profile.jpg" // save in /public/about.jpg
              alt="About"
              width={400}
              height={400}
              className="rounded-xl shadow-lg object-cover"
            />
          </div>

          {/* Text */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              I’m a passionate web developer focused on creating modern,
              fast, and scalable web applications. With a strong background in
              React, TypeScript, and Next.js, I enjoy building experiences that
              are not only functional but also delightful to use.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
