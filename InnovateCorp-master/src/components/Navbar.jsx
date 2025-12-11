import React, { useState, useRef } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "pricing", label: "Pricing" },
  { id: "insights", label: "Insights" },
  { id: "testimonials", label: "Testimonials" },
  { id: "faq", label: "FAQ" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const target = document.getElementById(id);
    if (!target) return;

    // account for fixed navbar height
    const headerHeight = navRef.current?.offsetHeight || 64;
    const targetY = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8; // small gap

    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
  };

  return (
    <nav ref={navRef} className="w-full flex items-center justify-between py-4 px-6 md:px-10 bg-white shadow-sm fixed top-0 z-50">
      {/* Logo + Name */}
      <div className="flex items-center gap-2">
        <a href="#home" onClick={(e) => handleNavClick(e, "home")} className="flex items-center gap-2">
          <img src="/logo.svg" alt="logo" className="w-7 h-7" />
          <span className="text-lg font-semibold text-gray-900">InnovateCorp</span>
        </a>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-gray-600 text-sm">
        {NAV_ITEMS.map((it) => (
          <a
            key={it.id}
            href={`#${it.id}`}
            onClick={(e) => handleNavClick(e, it.id)}
            className="hover:text-gray-900"
          >
            {it.label}
          </a>
        ))}

        <button onClick={(e) => handleNavClick(e, "pricing")} className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700">
          Get Started
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? <HiX /> : <HiMenu />}
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col gap-4 py-6 px-6 text-gray-700 md:hidden">
          {NAV_ITEMS.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              onClick={(e) => handleNavClick(e, it.id)}
              className="hover:text-gray-900 block py-2"
            >
              {it.label}
            </a>
          ))}

          <button
            onClick={(e) => handleNavClick(e, "pricing")}
            className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700"
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
