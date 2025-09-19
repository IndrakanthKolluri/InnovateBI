// components/Solutions.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import federal from '../Public/images/federal_solutions.jpeg';
import software from '../Public/images/software_development.jpg';
import it from '../Public/images/it_consulting.jpg';
import project from '../Public/images/project_management.jpg';
import implementation from '../Public/images/solution_implementation.jpg';
import strategy from '../Public/images/solution_strategy.jpg';

const SolutionCard = ({ icon, title, description, items, delay, image }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  
  return (
    <div 
      ref={ref}
      className={`bg-gradient-to-b from-white to-blue-50 rounded-xl shadow-lg p-6 transition-all duration-500 hover:shadow-xl border border-blue-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="h-64 mb-4 overflow-hidden rounded-lg"> {/* Changed from h-52 to h-64 */}
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
      </div>
      <div className="text-blue-600 text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-blue-800 mb-4">{title}</h3>
      <p className="text-blue-600 mb-5">{description}</p>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            <span className="text-blue-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Solutions = () => {
  const solutions = [
    {
      icon: "🏛️",
      title: "Federal Solutions",
      description: "Comprehensive BI solutions designed for government agencies with strict compliance requirements.",
      items: [
        "Compliance with government regulations",
        "Secure data handling",
        "Custom reporting for federal needs"
      ],
      image: federal
    },
    {
      icon: "💻",
      title: "Software Development",
      description: "Custom software solutions that integrate seamlessly with your existing systems and processes.",
      items: [
        "Custom application development",
        "System integration",
        "API development and management"
      ],
      image: software
    },
    {
      icon: "📋",
      title: "Project Management",
      description: "End-to-end project management ensuring your initiatives are delivered successfully.",
      items: [
        "Agile project management",
        "Risk mitigation",
        "Stakeholder communication"
      ],
      image: project
    },
    {
      icon: "🔍",
      title: "IT Consulting",
      description: "Strategic IT consulting to help you make informed technology decisions aligned with business goals.",
      items: [
        "Technology assessment",
        "Strategic planning",
        "Vendor selection"
      ],
      image: it
    }
  ];

  return (
    <section id="solutions" className="py-16 md:py-24 bg-gradient-to-b from-blue-100 to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">Our Solutions</h2>
          <p className="text-xl text-blue-600 max-w-3xl mx-auto">
            We provide tailored solutions across various domains to address your specific business challenges.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <SolutionCard 
              key={index}
              icon={solution.icon}
              title={solution.title}
              description={solution.description}
              items={solution.items}
              image={solution.image}
              delay={index * 100}
            />
          ))}
        </div>
        
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <img 
              src={strategy}
              alt="Solution Strategy" 
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="md:w-1/2">
            <img 
              src={implementation}
              alt="Solution Implementation" 
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;