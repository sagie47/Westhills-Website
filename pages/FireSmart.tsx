import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle } from 'lucide-react';

export const FireSmart: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-brand-black text-white py-20 mb-20">
        <div className="container mx-auto px-6 text-center">
           <ShieldCheck className="w-16 h-16 mx-auto mb-6 text-brand-blue" />
           <h1 className="font-heading text-6xl font-bold mb-6">FireSmart™ Landscaping</h1>
           <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
             Living in the Okanagan means living with wildfire risk. We design properties that are beautiful, functional, and defensible.
           </p>
        </div>
      </div>

      <div className="container mx-auto px-6">
        
        {/* The Zones */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
           <div className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-shadow border-t-4 border-t-red-600">
             <div className="flex items-center gap-3 mb-6">
               <div className="bg-red-50 p-2 rounded-full">
                 <AlertTriangle className="text-red-600 w-6 h-6" />
               </div>
               <h3 className="font-heading text-2xl font-bold text-brand-black">Immediate Zone</h3>
             </div>
             <p className="text-xs font-bold text-red-600 mb-4 uppercase tracking-widest border-b border-gray-100 pb-2">0 - 1.5 Metres</p>
             <p className="text-gray-600 text-sm leading-relaxed">
               This is the non-combustible zone closest to your home. We replace bark mulch with decorative river rock, remove cedar hedges, and ensure no vegetation touches the siding.
             </p>
           </div>

           <div className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-shadow border-t-4 border-t-orange-500">
             <div className="flex items-center gap-3 mb-6">
               <div className="bg-orange-50 p-2 rounded-full">
                 <AlertTriangle className="text-orange-600 w-6 h-6" />
               </div>
               <h3 className="font-heading text-2xl font-bold text-brand-black">Intermediate Zone</h3>
             </div>
             <p className="text-xs font-bold text-orange-600 mb-4 uppercase tracking-widest border-b border-gray-100 pb-2">1.5 - 10 Metres</p>
             <p className="text-gray-600 text-sm leading-relaxed">
               Here we plant fire-resistant native species. Trees are spaced to prevent crown fires, and lower branches are pruned (limbed up) 2m from the ground.
             </p>
           </div>

           <div className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-shadow border-t-4 border-t-green-600">
             <div className="flex items-center gap-3 mb-6">
               <div className="bg-green-50 p-2 rounded-full">
                 <CheckCircle className="text-green-600 w-6 h-6" />
               </div>
               <h3 className="font-heading text-2xl font-bold text-brand-black">Extended Zone</h3>
             </div>
             <p className="text-xs font-bold text-green-600 mb-4 uppercase tracking-widest border-b border-gray-100 pb-2">10 - 30 Metres</p>
             <p className="text-gray-600 text-sm leading-relaxed">
               Managing vegetation density to reduce fire intensity. We thin out dense forests and remove deadfall to create a safe buffer for your property.
             </p>
           </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2">
             <div className="relative">
                 <div className="absolute top-4 left-4 w-full h-full border-4 border-brand-black z-0"></div>
                 <img src="https://picsum.photos/800/800?random=50" alt="FireSmart Garden" className="relative z-10 w-full shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" />
             </div>
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="font-heading text-4xl font-bold text-brand-black">Beauty Without The Risk</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Many homeowners fear that "FireSmart" means a barren landscape of just rocks. That is a myth. 
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Our designs utilize vibrant, drought-tolerant plants like Lavender, Yarrow, and Russian Sage. These plants retain moisture and are less likely to ignite compared to resinous evergreens like Cedar or Juniper.
            </p>
            <div className="bg-brand-gray p-8 border-l-4 border-brand-blue">
              <h4 className="font-heading font-bold text-brand-black mb-2 text-xl">Did you know?</h4>
              <p className="text-sm text-gray-600">
                Cedars and Junipers are highly flammable due to their oil content. We offer cedar hedge removal services and replace them with privacy screens or fire-resistant deciduous shrubs.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};