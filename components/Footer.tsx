import React from 'react';
import { Instagram, Facebook, Linkedin, MapPin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          
          {/* Brand */}
          <div className="space-y-6">
            <div>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-white">WEST HILLS</h2>
                <p className="text-[10px] uppercase tracking-[0.3em] text-brand-blue mt-1">Property Service</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">
              Elevating outdoor living in the Okanagan Valley through design, construction, and care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-blue transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-blue transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-blue transition-all"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Explore</h3>
            <ul className="space-y-4 text-sm text-gray-400 font-medium">
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Design & Build</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Hardscaping</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Property Maintenance</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Snow Removal</Link></li>
              <li><Link to="/portfolio" className="hover:text-brand-blue transition-colors">Project Gallery</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="shrink-0 mt-0.5 text-brand-blue" />
                <span>123 Vineyard Drive<br/>West Kelowna, BC V4T 1A1</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="shrink-0 text-brand-blue" />
                <a href="tel:+12505550199" className="hover:text-white">(250) 555-0199</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="shrink-0 text-brand-blue" />
                <a href="mailto:hello@westhills.ca" className="hover:text-white">hello@westhills.ca</a>
              </li>
            </ul>
          </div>

          {/* Service Area */}
          <div>
             <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Serving</h3>
             <div className="flex flex-wrap gap-2">
               {['West Kelowna', 'Upper Mission', 'Kelowna', 'Lake Country', 'Peachland'].map(area => (
                 <span key={area} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs text-gray-300 font-medium">
                   {area}
                 </span>
               ))}
             </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} West Hills Property Services. Built for the Okanagan.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};