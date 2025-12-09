import React from 'react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { ArrowRight, Trees, Shovel, Snowflake, CheckCircle2 } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import heroImage from '../images/craig-thomas-RRXvT5iD-q4-unsplash.jpg';
import serviceImage from '../images/michael-smith-Ub-GUnTVFfw-unsplash.jpg';
import beforeImage from '../images/before.webp';
import afterImage from '../images/after.webp';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full bg-white">

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-end pb-24 md:pb-32">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Okanagan Modern Landscape"
            className="w-full h-full object-cover transition-transform duration-[20s] hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="max-w-4xl animate-fade-up">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block w-8 h-[2px] bg-brand-blue"></span>
              <span className="text-gray-200 font-medium tracking-[0.2em] text-xs uppercase">Est. 2018 • Central Okanagan</span>
            </div>

            <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl text-white font-bold leading-[0.9] tracking-tight mb-8">
              Rugged Terrain.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-white">Refined Living.</span>
            </h1>

            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center mt-12">
              <Button size="lg" className="text-sm font-bold tracking-widest uppercase" onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}>
                Get an Estimate
              </Button>
              <Link to="/portfolio" className="text-white text-sm font-semibold tracking-widest uppercase hover:text-brand-blue transition-colors flex items-center gap-2 group">
                View Portfolio <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro: The Philosophy */}
      <section className="py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden relative group">
                <img src="https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=800&auto=format&fit=crop" alt="Craftsmanship" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-sm">
                  <span className="text-brand-black text-xs font-bold tracking-widest uppercase">West Kelowna Project</span>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-8">
              <h2 className="font-heading text-4xl md:text-6xl font-bold text-brand-black leading-tight tracking-tight">
                Bridging the gap between <span className="text-brand-blue">nature</span> and <span className="text-brand-blue">design.</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-500 leading-relaxed font-light">
                We don't just mow lawns; we curate outdoor experiences. West Hills Property Services specializes in high-end landscape construction and maintenance for the estates of the Upper Mission and West Kelowna.
              </p>
              <div className="flex flex-col gap-4 pt-4">
                {['Xeriscaping Experts', 'Certified Installers', 'Locally Owned'].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-brand-blue" size={20} />
                    <span className="text-brand-black font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services: Bento Grid Layout */}
      <section className="py-32 bg-brand-gray">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-black mb-4 tracking-tight">Our Expertise</h2>
              <p className="text-gray-500 text-lg">Comprehensive care for every season.</p>
            </div>
            <Link to="/services" className="hidden md:flex items-center gap-2 text-brand-blue font-semibold hover:opacity-70 transition-opacity">
              See all services <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[600px]">

            {/* Large Card */}
            <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer">
              <img src={serviceImage} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Design" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <Trees className="text-brand-blue w-10 h-10 mb-4" />
                <h3 className="text-3xl font-heading font-bold text-white mb-2">Landscape Design & Build</h3>
                <p className="text-gray-300 max-w-md">Master planning for estates. From conceptual 3D renders to the final stone laid.</p>
              </div>
            </div>

            {/* Small Card 1 */}
            <div className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-6 text-brand-blue">
                  <Shovel size={24} />
                </div>
                <h3 className="text-2xl font-heading font-bold text-brand-black mb-2">Hardscaping</h3>
                <p className="text-gray-500 text-sm">Retaining walls, patios, and pool decks built for the BC climate.</p>
              </div>
              <div className="mt-6 flex justify-end">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>

            {/* Small Card 2 */}
            <div className="group relative overflow-hidden rounded-3xl bg-brand-black p-8 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white">
                  <Snowflake size={24} />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-2">Winter Services</h3>
                <p className="text-gray-400 text-sm">Commercial snow removal and ice management.</p>
              </div>
              <div className="mt-6 flex justify-end">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Case Study */}
      <section className="py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-brand-blue font-bold tracking-[0.2em] uppercase text-xs mb-4">Transformation</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-black mb-6 tracking-tight">The Upper Mission Project</h2>
            <p className="text-gray-500 max-w-2xl text-lg font-light">
              See how we transformed a steep, unusable slope into a multi-tiered outdoor living space.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <BeforeAfterSlider
              beforeImage={beforeImage}
              afterImage={afterImage}
              altText="Upper Mission Retaining Wall Project"
            />
          </div>
        </div>
      </section>

      {/* Minimal Quote Section */}
      <section id="quote" className="py-32 bg-brand-black relative overflow-hidden">
        {/* Subtle Gradient Blob */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row gap-24 items-start">

            <div className="lg:w-1/2 space-y-8 sticky top-32">
              <h2 className="font-heading text-5xl md:text-7xl font-bold text-white tracking-tight leading-none">
                Let's build <br /><span className="text-gray-500">something lasting.</span>
              </h2>
              <p className="text-gray-400 text-xl font-light max-w-md">
                Begin your journey with a complimentary site consultation. We typically respond within 24 hours.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                <div>
                  <span className="block text-4xl font-bold text-brand-blue mb-1">150+</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Estates Managed</span>
                </div>
                <div>
                  <span className="block text-4xl font-bold text-brand-blue mb-1">5.0</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Client Rating</span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-3xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">First Name</label>
                    <input type="text" className="w-full bg-transparent border-b border-gray-700 text-white py-3 focus:border-brand-blue focus:outline-none transition-colors" placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Last Name</label>
                    <input type="text" className="w-full bg-transparent border-b border-gray-700 text-white py-3 focus:border-brand-blue focus:outline-none transition-colors" placeholder="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-gray-700 text-white py-3 focus:border-brand-blue focus:outline-none transition-colors" placeholder="jane@example.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Interest</label>
                  <select className="w-full bg-transparent border-b border-gray-700 text-white py-3 focus:border-brand-blue focus:outline-none transition-colors appearance-none">
                    <option className="bg-brand-black">Landscape Design</option>
                    <option className="bg-brand-black">Hardscaping</option>
                    <option className="bg-brand-black">Maintenance</option>
                    <option className="bg-brand-black">Snow Removal</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Details</label>
                  <textarea className="w-full bg-transparent border-b border-gray-700 text-white py-3 focus:border-brand-blue focus:outline-none transition-colors h-32 resize-none" placeholder="Tell us about your vision..."></textarea>
                </div>

                <Button variant="white" className="w-full mt-8" size="lg">
                  Request Consultation
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};