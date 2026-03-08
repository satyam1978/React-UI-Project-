import React, { useState } from 'react';
import { 
  Search, Play, BookOpen, Clock, Users, Video, 
  ChevronDown, Menu, X, Star, CheckCircle2, MonitorPlay, GraduationCap
} from 'lucide-react';

export default function EtechLandingPage() {
  // State for interactivity
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Universal click handler for the frontend mockup
  const handleAction = (actionName) => {
    alert(`${actionName} action triggered! Ready for backend connection.`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if(searchQuery.trim()) {
        alert(`Searching backend database for courses matching: "${searchQuery}"`);
    } else {
        alert("Please enter a course name to search.");
    }
  };

  return (
    <div className="font-sans text-gray-800 bg-white overflow-x-hidden">
      
      {/* --- 1. NAVBAR --- */}
      <nav className="bg-white py-4 px-6 md:px-12 flex justify-between items-center sticky top-0 z-50 border-b border-gray-100">
        <div className="text-2xl font-black text-gray-900 tracking-tight cursor-pointer" onClick={() => handleAction('Go to Home')}>
            Etech.
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 text-sm font-semibold text-gray-700">
            <div className="flex items-center gap-1 cursor-pointer hover:text-fuchsia-600 transition" onClick={() => handleAction('Open Courses Menu')}>
                Courses <ChevronDown size={16} className="text-fuchsia-500"/>
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:text-fuchsia-600 transition" onClick={() => handleAction('Open Teachers Menu')}>
                Teachers <ChevronDown size={16} className="text-fuchsia-500"/>
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:text-fuchsia-600 transition" onClick={() => handleAction('Open Offers Menu')}>
                Offers <ChevronDown size={16} className="text-fuchsia-500"/>
            </div>
            <div className="cursor-pointer hover:text-fuchsia-600 transition" onClick={() => handleAction('Go to Contact Page')}>Contact</div>
        </div>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
            <button onClick={() => handleAction('Sign In')} className="text-gray-700 font-bold hover:text-fuchsia-600 transition">Sign In</button>
            <button onClick={() => handleAction('Start Free Trial')} className="bg-fuchsia-500 hover:bg-fuchsia-600 text-white px-6 py-2.5 rounded-full font-bold shadow-md shadow-fuchsia-200 transition transform hover:-translate-y-0.5">
                Free Trial
            </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-gray-800" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
          <div className="lg:hidden bg-white absolute top-{70px} left-0 w-full shadow-xl z-40 flex flex-col p-6 space-y-4 font-semibold">
              <span className="cursor-pointer text-gray-700" onClick={() => handleAction('Mobile Courses')}>Courses</span>
              <span className="cursor-pointer text-gray-700" onClick={() => handleAction('Mobile Teachers')}>Teachers</span>
              <span className="cursor-pointer text-gray-700" onClick={() => handleAction('Mobile Offers')}>Offers</span>
              <span className="cursor-pointer text-gray-700" onClick={() => handleAction('Mobile Contact')}>Contact</span>
              <hr className="border-gray-100"/>
              <button onClick={() => handleAction('Sign In')} className="text-left text-gray-700">Sign In</button>
              <button onClick={() => handleAction('Start Free Trial')} className="bg-fuchsia-500 text-white px-6 py-3 rounded-full text-center">Free Trial</button>
          </div>
      )}

      {/* --- 2. HERO SECTION --- */}
      <section className="px-6 md:px-12 py-12 md:py-20 flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto gap-12">
        <div className="lg:w-1/2 space-y-8 relative z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#1a103c] leading-tight">
                Develop your<br/>skills in a new<br/>and unique way
            </h1>
            <p className="text-gray-500 text-lg max-w-lg leading-relaxed font-medium">
                Explore a transformative approach to skill development on our online learning platform. Discover a new realm of learning experiences and elevate your expertise in unique ways.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-4">
                <button onClick={() => handleAction('Enroll Now')} className="bg-fuchsia-500 hover:bg-fuchsia-600 text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-fuchsia-200 transition transform hover:-translate-y-1">
                    Enroll Now
                </button>
                <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleAction('Play Intro Video')}>
                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition">
                        <Play size={20} className="ml-1" fill="currentColor" />
                    </div>
                    <span className="font-bold text-gray-800 group-hover:text-purple-600 transition">What's Etech?</span>
                </div>
            </div>
        </div>
        
        <div className="lg:w-1/2 relative w-full flex justify-center">
            {/* Background blob/shape decoration */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-{400px} h-{400px} bg-purple-100 rounded-full blur-3xl opacity-50 z-0"></div>
            
            {/* Main Hero Image */}
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt="Student smiling" className="relative z-10 w-full max-w-md object-cover rounded-[3rem] shadow-2xl" />
            
            {/* Floating Badges */}
            <div className="absolute top-10 -left-6 md:-left-12 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 z-20 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center"><MonitorPlay size={20} /></div>
                <div>
                    <h4 className="font-bold text-sm">50+</h4>
                    <p className="text-xs text-gray-500 font-medium">Online Courses</p>
                </div>
            </div>

            <div className="absolute bottom-20 -right-6 md:-right-12 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 z-20 animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="w-10 h-10 bg-fuchsia-100 text-fuchsia-600 rounded-lg flex items-center justify-center"><Users size={20} /></div>
                <div>
                    <h4 className="font-bold text-sm">10k+</h4>
                    <p className="text-xs text-gray-500 font-medium">Online Students</p>
                </div>
            </div>
        </div>
      </section>

      {/* --- 3. BRAND LOGOS BANNER --- */}
      <div className="bg-gradient-to-red from-purple-500 to-fuchsia-500 py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap justify-center gap-8 md:justify-between items-center text-white font-bold text-xl md:text-2xl opacity-90">
            <span className="flex items-center gap-2"><div className="w-6 h-6 bg-white rounded-full"></div> duolingo</span>
            <span className="flex items-center gap-2"><div className="w-6 h-6 border-2 border-white rounded-sm"></div> magic leap</span>
            <span className="flex items-center gap-2"><div className="w-6 h-6 bg-white rounded-sm"></div> Microsoft</span>
            <span className="flex items-center gap-2"><div className="w-6 h-6 border-2 border-white rounded-full"></div> Codecov</span>
            <span className="flex items-center gap-2"><div className="w-6 h-6 bg-white rounded-full"></div> UserTesting</span>
        </div>
      </div>

      {/* --- 4. SEARCH COURSES SECTION --- */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#1a103c] mb-8">Search Courses</h2>
        <form onSubmit={handleSearch} className="relative flex items-center shadow-lg rounded-full bg-white border border-gray-100 p-2">
            <Search className="text-gray-400 ml-4" size={24} />
            <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for over 50+ courses" 
                className="flex px-4 py-3 bg-transparent outline-none text-gray-700 font-medium"
            />
            <button type="submit" className=" absolute right-2 bg-fuchsia-500 hover:bg-fuchsia-600 text-white px-8 py-3 rounded-full font-bold transition">
                Search
            </button>
        </form>
      </section>

      {/* --- 5. BENEFITS SECTION --- */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Grid Images */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-4 relative">
            <div className="absolute inset-0 bg-gradient-to-transition from-fuchsia-200 to-purple-200 rounded-[3rem] -z-10 transform rotate-3 scale-105"></div>
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" alt="Student 1" className="rounded-tl-[3rem] rounded-br-[3rem] w-full h-48 md:h-64 object-cover shadow-md" />
            <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=400&q=80" alt="Student 2" className="rounded-tr-[3rem] rounded-bl-[3rem] w-full h-48 md:h-64 object-cover shadow-md mt-6" />
            <img src="https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=400&q=80" alt="Student 3" className="rounded-tr-[3rem] rounded-bl-[3rem] w-full h-48 md:h-64 object-cover shadow-md -mt-6" />
            <img src="https://images.unsplash.com/photo-1506863530036-1ef04f64d0bc?auto=format&fit=crop&w=400&q=80" alt="Student 4" className="rounded-tl-[3rem] rounded-br-[3rem] w-full h-48 md:h-64 object-cover shadow-md" />
        </div>

        {/* Benefits List */}
        <div className="lg:w-1/2 space-y-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a103c] leading-tight">
                <span className="text-fuchsia-500 font-medium block text-lg mb-2">Benefits</span> 
                From Our Online Learning
            </h2>
            
            <div className="space-y-6">
                {[
                    { title: "Online Degrees", desc: "Earn accredited degrees from the comfort of your home, opening doors to a world of possibilities.", icon: <GraduationCap size={24}/>, color: "text-purple-600", bg: "bg-purple-100" },
                    { title: "Short Courses", desc: "Enhance your skills with concise and focused short courses, designed for quick and effective learning.", icon: <BookOpen size={24}/>, color: "text-pink-600", bg: "bg-pink-100" },
                    { title: "Training From Experts", desc: "Immerse yourself in knowledge sharing with industry experts, guiding you through real-world applications.", icon: <Users size={24}/>, color: "text-fuchsia-600", bg: "bg-fuchsia-100" },
                    { title: "1.5k+ Video Courses", desc: "Dive into a vast library of 1.5k+ video courses covering diverse subjects, offering a rich visual learning experience.", icon: <Video size={24}/>, color: "text-red-500", bg: "bg-red-100" }
                ].map((benefit, idx) => (
                    <div key={idx} className="flex gap-4">
                        <div className={`w-14 h-14 rounded-full ${benefit.bg} ${benefit.color} flex items-center justify-center shrink-0`}>
                            {benefit.icon}
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-[#1a103c] mb-1">{benefit.title}</h4>
                            <p className="text-gray-500 text-sm leading-relaxed font-medium">{benefit.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* --- 6. POPULAR COURSES --- */}
      <section className="py-20 bg-gradient from-purple-600 to-fuchsia-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Our Popular Courses</h2>
                <p className="text-purple-700 max-w-2xl mx-auto font-medium">
                    Discover our most sought-after courses, carefully curated to impart in-demand skills and empower your career. Join the engaging learning community today!
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                    { img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80", tag: "Web Design", title: "Web Design & Development", lessons: 25, students: 120, price: "$163.00" },
                    { img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80", tag: "UI/UX Design", title: "Wireframing & Prototyping", lessons: 18, students: 95, price: "$120.00" },
                    { img: "https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?auto=format&fit=crop&w=600&q=80", tag: "Data Science", title: "Python For Data Science", lessons: 40, students: 300, price: "$432.00" }
                ].map((course, idx) => (
                    <div key={idx} className="bg-white rounded-3xl p-4 shadow-xl hover:-translate-y-2 transition duration-300">
                        <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                            <img src={course.img} alt={course.title} className="w-full h-full object-cover" />
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-fuchsia-600 text-xs font-bold px-3 py-1 rounded-full">
                                {course.tag}
                            </div>
                        </div>
                        <div className="px-2">
                            <h3 className="text-xl font-bold text-[#1a103c] mb-3">{course.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-500 font-medium mb-6">
                                <span className="flex items-center gap-1"><BookOpen size={16} className="text-fuchsia-500"/> {course.lessons} Classes</span>
                                <span className="flex items-center gap-1"><Users size={16} className="text-fuchsia-500"/> {course.students} Students</span>
                            </div>
                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                <span className="text-2xl font-black text-[#1a103c]">{course.price}</span>
                                <button onClick={() => handleAction(`Join ${course.title}`)} className="text-fuchsia-600 bg-fuchsia-50 hover:bg-fuchsia-100 px-5 py-2 rounded-full font-bold text-sm transition">
                                    Join Course
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="text-center mt-12">
                <button onClick={() => handleAction('View All Courses')} className="border-2 border-white text-white hover:bg-white hover:text-fuchsia-600 px-8 py-3 rounded-full font-bold transition">
                    Explore All Courses
                </button>
            </div>
        </div>
      </section>

      {/* --- 7. BECOME AN INSTRUCTOR --- */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16">
        <div className="lg:w-1/2 space-y-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a103c] leading-tight">
                If You Are A Certified Teacher Then <span className="text-fuchsia-500">Become An Instructor</span>
            </h2>
            <p className="text-gray-500 font-medium leading-relaxed">
                Unlock the opportunity to inspire and educate learners worldwide. Join our platform as an instructor, share your expertise, and connect with a global audience eager to learn.
            </p>
            
            <h4 className="text-xl font-bold text-[#1a103c]">Enjoy Many Perks</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["Global Impact", "Creative Freedom", "Flexible Schedule", "Monetize Your Expertise", "Innovative Teaching Tools", "Professional Development", "Recognition & Management", "Networking Opportunities"].map((perk, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-600 font-medium text-sm">
                        <CheckCircle2 size={18} className="text-fuchsia-500 shrink-0" /> {perk}
                    </div>
                ))}
            </div>

            <button onClick={() => handleAction('Become Instructor Form')} className="mt-8 bg-fuchsia-500 hover:bg-fuchsia-600 text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-fuchsia-200 transition">
                Become An Instructor
            </button>
        </div>

        <div className="lg:w-1/2 flex justify-center relative">
            {/* Custom Arch Shape for Image */}
            <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px]">
                <div className="absolute inset-0 bg-gradient from-fuchsia-200 to-purple-100 rounded-t-full border-b-8 border-fuchsia-500 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" alt="Instructor" className="w-full h-full object-cover object-top pt-8 px-4" />
                </div>
                {/* Decorative Dots Pattern */}
                <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-[radial-gradient(#d946ef_2px,transparent_2px)] {background-size:16px_16px} opacity-30"></div>
            </div>
        </div>
      </section>

      

      

    </div>
  );
}