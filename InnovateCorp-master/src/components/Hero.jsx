import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen w-full bg-cover bg-center flex items-center"
      style={{ backgroundImage: "url('/hero.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/70"></div>

      <div className="relative z-10 max-w-xl ml-10">
        <h1 className="text-5xl font-bold text-gray-900 leading-tight">
          Transform Your Business with
          <br />
          <span className="text-blue-600">Innovation</span>
        </h1>

        <p className="text-gray-700 mt-4 text-lg">
          We help companies unlock their potential through strategic consulting,
          digital transformation, and innovative solutions that drive
          sustainable growth.
        </p>

        <div className="mt-6 flex gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-md font-semibold shadow-md">
            Start Your Journey
          </button>
          <button className="text-gray-800 font-medium hover:underline">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
