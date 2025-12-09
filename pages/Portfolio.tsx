import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import image1 from '../images/New folder/fraem-gmbh-XetPrcHCzZg-unsplash.jpg';
import image2 from '../images/New folder/maxim-tolchinskiy-5H0swzTVzrY-unsplash.jpg';
import image4 from '../images/New folder/milin-john-eROpOENKzUw-unsplash.jpg';
import image6 from '../images/New folder/zr-lin-8qH-3mJYwNU-unsplash.jpg';

const projects = [
  {
    id: 1,
    title: "Lakeview Heights Estate",
    category: "Hardscaping",
    description: "A complete overhaul of a steep backyard slope, introducing three tiers of usable space with natural stone retaining walls.",
    image: image1
  },
  {
    id: 2,
    title: "Black Mountain Xeriscape",
    category: "Design",
    description: "Replacing a water-heavy turf lawn with river rock, ornamental grasses, and drought-tolerant perennials.",
    image: image2
  },
  {
    id: 3,
    title: "Upper Mission Pool Deck",
    category: "Construction",
    description: "Integration of a new pool with large format pavers and a custom fire pit area.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Kelowna South Modern",
    category: "Design & Build",
    description: "Minimalist front yard transformation featuring concrete steppers and architectural lighting.",
    image: image4
  },
  {
    id: 5,
    title: "Wilden Nature Scape",
    category: "Native Planting",
    description: "Restoring the natural hillside with native bunchgrasses and erosion control retaining.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Vineyard Drive Entry",
    category: "Commercial",
    description: "Statement entrance for a local winery, focusing on seasonal color and low maintenance.",
    image: image6
  }
];

export const Portfolio: React.FC = () => {
  return (
    <div className="bg-brand-gray min-h-screen">
      <div className="pt-40 pb-20 px-6 md:px-12 max-w-[1440px] mx-auto text-center">
        <span className="text-brand-blue font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Selected Works</span>
        <h1 className="font-heading text-6xl md:text-8xl text-brand-black font-bold tracking-tight mb-8">
          The Gallery.
        </h1>
        <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto">
          A collection of our finest transformations across the Central Okanagan.
        </p>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project) => (
            <div key={project.id} className="group relative break-inside-avoid">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Overlay Icon */}
                <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md p-3 rounded-full text-white opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <ArrowUpRight size={24} />
                </div>
              </div>

              <div className="mt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                    <h3 className="text-2xl font-heading font-bold text-brand-black mb-2">{project.title}</h3>
                    <p className="text-gray-500 font-light text-sm leading-relaxed max-w-md">{project.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};