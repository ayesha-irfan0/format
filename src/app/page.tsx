"use client";

import React from "react";
import Image from "next/image";

const Page: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Navbar */}
      <header className="w-full shadow-sm bg-white">
        <nav className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold text-blue-600">MyPortfolio</h1>
          <ul className="flex gap-6 text-gray-700 font-medium">
            <li>
              <a href="/" className="hover:text-blue-600 transition">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-blue-600 transition">
                About
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-blue-600 transition">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-grow flex items-center justify-center px-6">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/profile.jpg" // save your image in public/profile.jpg
              alt="Profile"
              width={400}
              height={400}
              className="rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* Text */}
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Hi, I’m Ayesha 👋
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I create modern, responsive, and user-friendly web applications
              using <span className="font-semibold">Next.js, TailwindCSS</span>,
              and <span className="font-semibold">TypeScript</span>.
            </p>

            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="/about"
                className="px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                About Me
              </a>
              <a
                href="/contact"
                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Page;
