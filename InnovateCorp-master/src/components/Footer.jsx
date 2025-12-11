import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + Text */}
        <div>
          <h3 className="text-white text-xl font-bold">InnovateCorp</h3>
          <p className="mt-3 text-gray-400">
            Transforming businesses through innovation, strategy, and digital
            excellence.
          </p>

          <div className="flex gap-4 mt-4">
            <i className="fab fa-linkedin text-xl"></i>
            <i className="fab fa-twitter text-xl"></i>
            <i className="fab fa-facebook text-xl"></i>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Services</h4>
          <ul className="space-y-2">
            <li>Business Consulting</li>
            <li>Digital Transformation</li>
            <li>Strategic Planning</li>
            <li>Process Optimization</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Company</h4>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">
            Contact Info
          </h4>
          <ul className="space-y-3">
            <li>📧 hello@innovatecorp.com</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>📍 New York, NY 10001</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
