// components/About.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import Team from '../Public/images/team.jpg';
import Office from '../Public/images/office.jpg';
import Client from '../Public/images/client.jpg';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  
  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-blue-100 to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <div 
              ref={ref}
              className={`relative transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            >
              <div className="absolute -inset-4 bg-blue-200 rounded-lg blur opacity-30"></div>
              <img 
                src={Office} 
                alt="About Innovative BI Team" 
                className="relative rounded-lg shadow-lg z-10"
              />
              <div className="absolute -bottom-4 -right-4 bg-white p-2 rounded-lg shadow-lg z-20">
                <img 
                  src={Team} 
                  alt="Our Office" 
                  className="h-24 w-32 rounded object-cover"
                />
              </div>
              <div className="absolute -top-4 -left-4 bg-white p-2 rounded-lg shadow-lg z-20">
                <img 
                  src={Client} 
                  alt="Client Meeting" 
                  className="h-24 w-32 rounded object-cover"
                />
              </div>
            </div>
          </div>
          <div className="md:w-1/2 md:pl-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-6">About Innovative BI</h2>
            <p className="text-lg text-blue-700 mb-6">
              Innovative BI is a leading provider of business intelligence solutions that help organizations transform raw data into actionable insights. With over a decade of experience, we've helped businesses across various industries make data-driven decisions that drive growth and efficiency.
            </p>
            <p className="text-lg text-blue-700 mb-8">
              Our team of experts combines technical expertise with industry knowledge to deliver customized solutions that address your unique challenges and opportunities.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-6 shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <h3 className="font-semibold text-xl mb-3">Our Expertise</h3>
                <p className="opacity-90">15+ years of experience in delivering cutting-edge IT solutions and consulting services.</p>
              </div>
              <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl p-6 shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <h3 className="font-semibold text-xl mb-3">Our Approach</h3>
                <p className="opacity-90">Client-centric methodology focused on delivering measurable results and ROI.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;