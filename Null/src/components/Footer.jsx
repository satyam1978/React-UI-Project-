import React from 'react'

import { 
  // ... your existing Etech imports ...
  Facebook, Twitter, Instagram, Linkedin, Send 
} from 'lucide-react';

const Footer = () => {
  return (
    <div>
      {/* --- 9. FOOTER SECTION --- */}
      <footer className="bg-[#1a103c] text-purple-100 py-16 px-6 md:px-12 border-t-8 border-fuchsia-500 rounded-t-[3rem] mt-12 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Column */}
            <div className="space-y-6">
                <div className="text-3xl font-black text-white tracking-tight">
                    Etech.
                </div>
                <p className="text-purple-200 text-sm leading-relaxed font-medium">
                    Explore a transformative approach to skill development. Discover a new realm of learning experiences and elevate your expertise.
                </p>
                <div className="flex gap-4 pt-2">
                    {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                        <a key={i} href="#" onClick={(e) => { e.preventDefault(); handleAction('Social Link'); }} className="w-10 h-10 bg-purple-900/50 hover:bg-fuchsia-500 text-white rounded-full flex items-center justify-center transition transform hover:-translate-y-1">
                            <Icon size={18} />
                        </a>
                    ))}
                </div>
            </div>

            {/* Quick Links */}
            <div>
                <h4 className="text-white text-lg font-bold mb-6">Quick Links</h4>
                <ul className="space-y-4 text-sm font-medium">
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleAction('Footer: About Us'); }} className="hover:text-fuchsia-400 transition">About Us</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleAction('Footer: Courses'); }} className="hover:text-fuchsia-400 transition">Our Courses</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleAction('Footer: Teachers'); }} className="hover:text-fuchsia-400 transition">Expert Teachers</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleAction('Footer: Contact'); }} className="hover:text-fuchsia-400 transition">Contact Us</a></li>
                </ul>
            </div>

            {/* Support */}
            <div>
                <h4 className="text-white text-lg font-bold mb-6">Support</h4>
                <ul className="space-y-4 text-sm font-medium">
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleAction('Footer: Help Center'); }} className="hover:text-fuchsia-400 transition">Help Center</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleAction('Footer: Terms'); }} className="hover:text-fuchsia-400 transition">Terms of Service</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleAction('Footer: Privacy'); }} className="hover:text-fuchsia-400 transition">Privacy Policy</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleAction('Footer: FAQ'); }} className="hover:text-fuchsia-400 transition">FAQs</a></li>
                </ul>
            </div>

            {/* Newsletter */}
            <div>
                <h4 className="text-white text-lg font-bold mb-6">Newsletter</h4>
                <p className="text-purple-200 text-sm mb-4 font-medium">
                    Subscribe to get the latest courses, updates, and special offers delivered to your inbox.
                </p>
                <form 
                    onSubmit={(e) => { 
                        e.preventDefault(); 
                        handleAction('Newsletter Subscription'); 
                    }} 
                    className="relative flex items-center"
                >
                    <input 
                        type="email" 
                        placeholder="Enter your email" 
                        required
                        className="w-full bg-purple-900/30 border border-purple-800 text-white px-4 py-3 rounded-full focus:outline-none focus:border-fuchsia-500 placeholder-purple-400 text-sm"
                    />
                    <button type="submit" className="absolute right-1 w-10 h-10 bg-fuchsia-500 hover:bg-fuchsia-600 text-white rounded-full flex items-center justify-center transition">
                        <Send size={16} className="ml-[-2px]" />
                    </button>
                </form>
            </div>

        </div>

        {/* Copyright Bar */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-purple-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-purple-300">
            <p>© {new Date().getFullYear()} Etech Learning Platform. All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="hover:text-fuchsia-400 transition">Terms</a>
                <a href="#" className="hover:text-fuchsia-400 transition">Privacy</a>
                <a href="#" className="hover:text-fuchsia-400 transition">Cookies</a>
            </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer