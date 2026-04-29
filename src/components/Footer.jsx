"use client";

import { Droplet, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-mychoice-darkgreen text-mychoice-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-mychoice-cream p-1.5 rounded-full">
                <Droplet className="h-6 w-6 text-mychoice-yellow fill-mychoice-yellow" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider">MyChoice</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Bringing health and purity to your kitchen since 2010. We craft our oils with care to ensure you get the best nutrition in every drop.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-mychoice-yellow font-serif">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/#products" className="text-gray-300 hover:text-white transition-colors">Our Products</Link></li>
              <li><Link href="/blog" className="text-gray-300 hover:text-white transition-colors">Health Blog</Link></li>
              <li><Link href="/recipes" className="text-gray-300 hover:text-white transition-colors">Recipes</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-mychoice-yellow font-serif">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-mychoice-yellow mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300">123 Health Avenue, Nutrition City, New Delhi, India 110001</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-mychoice-yellow mr-3 flex-shrink-0" />
                <span className="text-gray-300">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-mychoice-yellow mr-3 flex-shrink-0" />
                <span className="text-gray-300">info@mychoiceproducts.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-mychoice-yellow font-serif">Newsletter</h4>
            <p className="text-gray-300 mb-4">Subscribe for healthy recipes, diet tips, and exclusive offers.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-mychoice-green border border-transparent focus:border-mychoice-yellow text-white px-4 py-3 rounded-lg outline-none"
              />
              <button 
                type="button" 
                className="bg-mychoice-yellow text-mychoice-darkgreen font-bold px-4 py-3 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-mychoice-green pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} MyChoice Oils. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
