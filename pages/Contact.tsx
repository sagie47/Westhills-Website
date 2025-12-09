import React from 'react';
import { Button } from '../components/Button';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        <div className="mb-20 text-center">
           <h1 className="font-heading text-6xl md:text-8xl font-bold text-brand-black tracking-tight mb-6">Get in Touch.</h1>
           <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto">
             Whether you have a specific vision or just a rough idea, we're here to help you navigate your landscape project.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
           {/* Contact Details */}
           <div className="space-y-12">
              <div className="bg-brand-gray rounded-3xl p-10">
                 <h3 className="font-heading text-2xl font-bold text-brand-black mb-8">Contact Information</h3>
                 <div className="space-y-8">
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform">
                       <MapPin size={20} />
                    </div>
                    <div>
                       <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Visit Us</span>
                       <p className="text-brand-black font-medium text-lg">123 Vineyard Drive<br/>West Kelowna, BC V4T 1A1</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform">
                       <Phone size={20} />
                    </div>
                    <div>
                       <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Call Us</span>
                       <p className="text-brand-black font-medium text-lg">(250) 555-0199</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform">
                       <Mail size={20} />
                    </div>
                    <div>
                       <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Email Us</span>
                       <p className="text-brand-black font-medium text-lg">hello@westhills.ca</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform">
                       <Clock size={20} />
                    </div>
                    <div>
                       <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Hours</span>
                       <p className="text-brand-black font-medium text-lg">Mon - Fri: 8am - 5pm</p>
                    </div>
                  </div>
                 </div>
              </div>

              <div className="bg-brand-blue text-white rounded-3xl p-10 relative overflow-hidden group cursor-pointer">
                 <div className="relative z-10">
                    <h3 className="font-heading text-2xl font-bold mb-2">Join the Team</h3>
                    <p className="text-blue-100 mb-6 max-w-xs">We are always looking for skilled landscapers and hardscape technicians.</p>
                    <div className="flex items-center gap-2 font-bold tracking-wider uppercase text-sm">
                      View Careers <ArrowRight size={16} />
                    </div>
                 </div>
                 <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              </div>
           </div>

           {/* Form */}
           <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-2xl shadow-gray-200/50">
              <h3 className="font-heading text-3xl font-bold text-brand-black mb-8">Send a Message</h3>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="group">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400 group-focus-within:text-brand-blue transition-colors">Name</label>
                    <input type="text" className="w-full bg-brand-gray border-b-2 border-transparent focus:border-brand-blue rounded-lg p-4 outline-none transition-all placeholder-gray-400" placeholder="Jane Doe" />
                  </div>
                  <div className="group">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400 group-focus-within:text-brand-blue transition-colors">Phone</label>
                    <input type="tel" className="w-full bg-brand-gray border-b-2 border-transparent focus:border-brand-blue rounded-lg p-4 outline-none transition-all placeholder-gray-400" placeholder="(250) 555-0000" />
                  </div>
                </div>
                <div className="group">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400 group-focus-within:text-brand-blue transition-colors">Email</label>
                  <input type="email" className="w-full bg-brand-gray border-b-2 border-transparent focus:border-brand-blue rounded-lg p-4 outline-none transition-all placeholder-gray-400" placeholder="jane@example.com" />
                </div>
                <div className="group">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400 group-focus-within:text-brand-blue transition-colors">Message</label>
                  <textarea className="w-full bg-brand-gray border-b-2 border-transparent focus:border-brand-blue rounded-lg p-4 outline-none h-40 resize-none transition-all placeholder-gray-400" placeholder="Tell us about your project goals..."></textarea>
                </div>
                <Button className="w-full py-5 text-base rounded-lg" size="lg">Send Message</Button>
              </form>
           </div>
        </div>

      </div>
    </div>
  );
};