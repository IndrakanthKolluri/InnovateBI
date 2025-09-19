// components/Roadmap.js
import React from 'react';
import { useInView } from 'react-intersection-observer';

const Roadmap = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  
  return (
    <section id="contact" className="py-16 md:py-24 bg-blue-800 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div 
          ref={ref}
          className={`text-center max-w-3xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Get Started

Let's Create a Roadmap for Business Success</h2>
          <p className="text-xl mb-10 opacity-90">
            Integrating robust strategies with innovation to create a roadmap for businesses to achieve measurable growth. Get associated with Innovative BI to know the superpower of data analytics and IT modernization services.
          </p>
          <button className="bg-white text-blue-800 font-semibold py-4 px-8 rounded-lg transition duration-300 transform hover:-translate-y-1 hover:shadow-lg">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;