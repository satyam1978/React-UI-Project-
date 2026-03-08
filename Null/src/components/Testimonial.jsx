import React from 'react'
import { 
  Search, Play, BookOpen, Clock, Users, Video, 
  ChevronDown, Menu, X, Star, CheckCircle2, MonitorPlay, GraduationCap
} from 'lucide-react';

const Testimonial = () => {
  return (
    <div>
      {/* --- 8. TESTIMONIALS --- */}
      <section className="py-20 bg-gradient from-fuchsia-100 to-purple-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a103c] mb-4">Student's Testimonials</h2>
                <p className="text-gray-500 max-w-2xl mx-auto font-medium">
                    Here's what our students have to say about their transformative learning experience on Etech. Real stories from real learners!
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { name: "Alexa Rodriguez", role: "Web Developer", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80", review: "Etech provided me with the structured learning path I needed. The practical projects and expert instructors truly elevated my coding skills." },
                    { name: "David Chen", role: "UX Designer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80", review: "The UI/UX courses here are phenomenal. I learned how to move beyond basic wireframes and create user experiences that actually convert." },
                    { name: "Sarah Williams", role: "Data Analyst", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80", review: "A game-changer for my career! The Python for Data Science course broke down complex algorithms into digestible, bite-sized lessons." }
                ].map((testimonial, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-3xl shadow-lg relative mt-8">
                        {/* Overlapping Avatar */}
                        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                            <img src={testimonial.img} alt={testimonial.name} className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover" />
                        </div>
                        
                        <div className="pt-10 text-center">
                            <h4 className="font-bold text-[#1a103c] text-lg">{testimonial.name}</h4>
                            <p className="text-fuchsia-500 text-sm font-bold mb-4">{testimonial.role}</p>
                            <div className="flex justify-center gap-1 text-yellow-400 mb-4">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed font-medium italic">
                                "{testimonial.review}"
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center gap-2 mt-12">
                <div className="w-8 h-2.5 bg-fuchsia-500 rounded-full cursor-pointer transition-all"></div>
                <div className="w-2.5 h-2.5 bg-fuchsia-200 hover:bg-fuchsia-400 rounded-full cursor-pointer transition-all"></div>
                <div className="w-2.5 h-2.5 bg-fuchsia-200 hover:bg-fuchsia-400 rounded-full cursor-pointer transition-all"></div>
            </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonial