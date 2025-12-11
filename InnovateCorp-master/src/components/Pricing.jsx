import React from "react";
import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-20 bg-gray-50">
      {/* Stats */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center mb-16">
        <div>
          <h3 className="text-4xl font-bold text-blue-600">500+</h3>
          <p className="text-gray-600">Projects Completed</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-600">98%</h3>
          <p className="text-gray-600">Client Satisfaction</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-600">15+</h3>
          <p className="text-gray-600">Years Experience</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-600">50+</h3>
          <p className="text-gray-600">Team Members</p>
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold text-gray-900">Choose Your Plan</h2>
        <p className="text-gray-600 mt-2">
          Flexible solutions designed to meet your business needs
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {/* Starter */}
        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-200">
          <h3 className="text-2xl font-semibold text-gray-900">Starter</h3>
          <p className="text-4xl font-bold mt-3">$2,999</p>
          <p className="text-gray-500 text-sm">per project</p>

          <ul className="mt-6 space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> Business Analysis
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> Strategic Planning
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> Implementation
              Support
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> 30-day Support
            </li>
          </ul>

          <button className="w-full mt-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300">
            Get Started
          </button>
        </div>

        {/* Professional */}
        <div className="relative bg-blue-600 text-white rounded-2xl shadow-lg p-8">
          <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-gray-900 text-sm font-semibold px-4 py-1 rounded-full">
            Most Popular
          </span>

          <h3 className="text-2xl font-semibold">Professional</h3>
          <p className="text-4xl font-bold mt-3">$7,999</p>
          <p className="text-white/80 text-sm">per project</p>

          <ul className="mt-6 space-y-3">
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-300" /> Everything in
              Starter
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-300" /> Digital
              Transformation
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-300" /> Process
              Optimization
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-300" /> 90-day Support
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-300" /> Priority Support
            </li>
          </ul>

          <button className="w-full mt-8 py-3 bg-white text-blue-600 font-semibold rounded-md hover:bg-gray-100">
            Get Started
          </button>
        </div>

        {/* Enterprise */}
        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-200">
          <h3 className="text-2xl font-semibold text-gray-900">Enterprise</h3>
          <p className="text-4xl font-bold mt-3">Custom</p>
          <p className="text-gray-500 text-sm">pricing</p>

          <ul className="mt-6 space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> Everything in
              Professional
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> Custom Solutions
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> Dedicated Team
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> Unlimited Support
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-green-500" /> 24/7 Availability
            </li>
          </ul>

          <button className="w-full mt-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
