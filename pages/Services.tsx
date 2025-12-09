import React from 'react';
import { Shovel, Trees, Scissors, Snowflake, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import designImage from '../images/michael-smith-Ub-GUnTVFfw-unsplash.jpg';
import hardscapingImage from '../images/michael-smith-bsld7GjQwjI-unsplash.jpg';
import maintenanceImage from '../images/fraem-gmbh-LVJnIiIeyO0-unsplash.jpg';
import snowImage from '../images/pexels-soc-nang-d-ng-2150345854-35065154.jpg';

const services = [
  {
    id: "design",
    title: "Landscape Design",
    subtitle: "From Concept to Reality",
    icon: <Trees className="w-6 h-6" />,
    description: "We believe a great landscape starts with a conversation. Our design process involves 3D master planning to visualize how your property will evolve over the seasons.",
    features: ["Master Planning", "Xeriscaping", "Native Planting", "Lighting Plans"],
    image: designImage
  },
  {
    id: "build",
    title: "Hardscaping",
    subtitle: "Built to Last",
    icon: <Shovel className="w-6 h-6" />,
    description: "The backbone of your outdoor living space. We build structural and decorative elements using locally sourced stone that withstands the Okanagan's freeze-thaw cycles.",
    features: ["Retaining Walls", "Paver Driveways", "Pool Decks", "Outdoor Kitchens"],
    image: hardscapingImage
  },
  {
    id: "maintain",
    title: "Maintenance",
    subtitle: "Protect Your Investment",
    icon: <Scissors className="w-6 h-6" />,
    description: "Our white-glove maintenance packages are designed for discerning homeowners who require their property to look pristine year-round, without lifting a finger.",
    features: ["Weekly Mowing", "Precision Pruning", "Fertilization", "Seasonal Cleanup"],
    image: maintenanceImage
  },
  {
    id: "snow",
    title: "Winter Services",
    subtitle: "Commercial & Strata",
    icon: <Snowflake className="w-6 h-6" />,
    description: "When the snow falls, we are already moving. Our 24/7 fleet monitoring ensures your commercial property is safe and accessible before business hours.",
    features: ["Snow Plowing", "Salting/Sanding", "Sidewalk Clearing", "Off-site Hauling"],
    image: snowImage
  }
];

export const Services: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="pt-40 pb-20 px-6 md:px-12 max-w-[1440px] mx-auto">
        <h1 className="font-heading text-6xl md:text-8xl text-brand-black font-bold tracking-tight mb-8">
          Services.
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 font-light max-w-3xl leading-relaxed">
          We combine agronomic science with architectural precision to create landscapes that are as functional as they are beautiful.
        </p>
      </div>

      <div className="flex flex-col">
        {services.map((service, index) => (
          <section key={service.id} className="sticky top-0 min-h-screen flex items-center bg-white border-t border-gray-100">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full py-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">

                <div className={`order-2 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-2xl flex items-center justify-center mb-8">
                    {service.icon}
                  </div>
                  <span className="text-brand-blue font-bold tracking-[0.2em] uppercase text-xs mb-2 block">{service.subtitle}</span>
                  <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-black mb-6 tracking-tight">{service.title}</h2>
                  <p className="text-gray-500 text-lg leading-relaxed mb-8 font-light">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.features.map(feature => (
                      <li key={feature} className="flex items-center gap-3 text-sm font-medium text-brand-black border-l-2 border-gray-200 pl-4 hover:border-brand-blue transition-colors">
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact">
                    <Button variant="outline" className="rounded-full">Get a Quote</Button>
                  </Link>
                </div>

                <div className={`order-1 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} h-full`}>
                  <div className="relative aspect-[4/5] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl group">
                    <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                </div>

              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};