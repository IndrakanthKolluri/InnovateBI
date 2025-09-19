// components/WhyChooseUs.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import innovation from '../Public/images/innovation.jpg';
import ceo from '../Public/images/ceo.jpg';

const FeatureCard = ({ icon, title, description, delay }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  
  return (
    <div 
      ref={ref}
      className={`bg-white rounded-xl p-5 shadow-md transition-all duration-500 hover:shadow-xl hover:-translate-y-1 border-l-4 border-blue-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start">
        <div className="bg-blue-100 p-3 rounded-lg mr-4 flex-shrink-0">
          <div className="text-blue-600 text-2xl">{icon}</div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-blue-800 mb-1">{title}</h3>
          <p className="text-blue-600 text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      icon: "⚡",
      title: "Excellence Agility",
      description: "Agile methodology to provide higher ROI."
    },
    {
      icon: "🛠️",
      title: "Rapid Customer Support",
      description: "Immediate customer support by IT experts."
    },
    {
      icon: "🏆",
      title: "Certified Technical Expertise",
      description: "Proven experience in IT solutions for more than 15 years."
    },
    {
      icon: "🏛️",
      title: "Trusted Federal Technology",
      description: "End-to-end Software Solutions Services"
    }
  ];

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-3">Why Choose Us</h2>
          <p className="text-lg text-blue-600 max-w-3xl mx-auto">
            Innovative BI: The Right Partner in Your Business Success
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-6 mb-10">
          <div className="lg:w-1/2">
            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, index) => (
                <FeatureCard 
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  delay={index * 100}
                />
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div 
              ref={ref}
              className={`bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 h-full text-white transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            >
              <div className="text-4xl mb-4">"</div>
              <blockquote className="text-lg italic mb-6">
                We turn complex data into clear insights, empowering smarter decisions and driving innovation across every level of your business.
              </blockquote>
              <div className="flex items-center">
                <div className="bg-blue-500 rounded-full w-12 h-12 flex items-center justify-center mr-3 overflow-hidden">
                  <img 
                    src={ceo} 
                    alt="Lakhmi Chinnam" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-md">Lakhmi Chinnam</p>
                  <p className="text-blue-200 text-sm">CEO of Innovative BI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="md:w-1/4">
              <img 
                src={innovation}
                alt="Innovation" 
                className="rounded-lg shadow-md w-full h-40 object-cover"
              />
            </div>
            <div className="md:w-3/4">
              <p className="text-blue-700 text-md mb-4">
                Our sheer dedication and commitment to providing business IT consulting services have named us the leading innovators and groundbreakers in the technology industry.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 transform hover:-translate-y-1 text-sm">
                Discover More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;