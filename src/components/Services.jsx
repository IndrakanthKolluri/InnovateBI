// components/Services.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import Artificial from '../Public/images/artificial-intelligence.jpg';
import Cloud from '../Public/images/cloud-services.jpg';
import Cybersecurity from '../Public/images/cyber-security.jpg';
import Digital from '../Public/images/digital.jpg';

const ServiceCard = ({ icon, title, description, delay, image }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  
  return (
    <div 
      ref={ref}
      className={`bg-gradient-to-b from-white to-blue-50 rounded-xl shadow-md overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:shadow-xl border border-blue-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="h-40 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
      </div>
      <div className="p-6">
        <div className="text-blue-600 mb-4 text-4xl">{icon}</div>
        <h3 className="text-xl font-semibold text-blue-800 mb-3">{title}</h3>
        <p className="text-blue-600">{description}</p>
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      icon: "🤖",
      title: "AI & Machine Learning",
      description: "Leverage artificial intelligence to gain predictive insights and automate decision-making processes.",
      image: Artificial
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      description: "Scalable cloud-based BI solutions that grow with your business and provide access from anywhere.",
      image: Cloud
    },
    {
      icon: "🔒",
      title: "Cybersecurity",
      description: "Protect your sensitive data with robust security measures and compliance frameworks.",
      image: Cybersecurity
    },
    {
      icon: "🔄",
      title: "Digital Modernization",
      description: "Transform legacy systems into modern, efficient digital platforms that drive innovation.",
      image: Digital
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">Our Services</h2>
          <p className="text-xl text-blue-600 max-w-3xl mx-auto">
            We offer a comprehensive suite of business intelligence services tailored to your specific needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              image={service.image}
              delay={index * 100}
            />
          ))}
        </div>
        
        {/* <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="w-full md:w-1/3">
            <img 
              src="/images/service-team.jpg" 
              alt="Our Service Team" 
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="w-full md:w-1/3">
            <img 
              src="/images/service-process.jpg" 
              alt="Our Service Process" 
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="w-full md:w-1/3">
            <img 
              src="/images/service-result.jpg" 
              alt="Service Results" 
              className="rounded-lg shadow-lg"
            />
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Services;