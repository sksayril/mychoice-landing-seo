"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Droplet } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Our Products", path: "#products" },
    { name: "Health & Blog", path: "#blog" },
    { name: "About Us", path: "#about" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-mychoice-green text-mychoice-cream shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group hover:-translate-y-1.5 transition-transform duration-300 ease-out">
              <div className="bg-mychoice-cream p-2 rounded-full group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-sm group-hover:shadow-md">
                <Droplet className="h-8 w-8 text-mychoice-yellow fill-mychoice-yellow" />
              </div>
              <span className="font-serif text-3xl font-bold tracking-wider group-hover:text-mychoice-yellow transition-colors duration-300">MyChoice</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.path}
                className="text-mychoice-cream hover:text-mychoice-yellow transition-colors font-medium text-lg"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact" className="bg-mychoice-yellow text-mychoice-green px-6 py-2 rounded-full font-bold hover:bg-yellow-400 transition-colors shadow-sm text-center">
              Contact Us
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-mychoice-cream hover:text-mychoice-yellow focus:outline-none"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-mychoice-darkgreen pb-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-mychoice-cream hover:text-mychoice-yellow hover:bg-mychoice-green rounded-md"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsOpen(false)} className="block w-full text-center px-3 py-2 mt-4 text-base font-bold text-mychoice-green bg-mychoice-yellow rounded-md hover:bg-yellow-400">
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
