// components/Hero.jsx
import React, { useState, useEffect } from 'react';
import DataVisual from '../Public/images/data-visualization.jpg';
import HeroDashboard from '../Public/images/hero-dashboard.jpg';
import TeamImage from '../Public/images/team-collaboration.jpg';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Excellence-Driven IT Consulting Company";

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Innovative <span className="text-blue-600">Business Intelligence</span> Solutions
            </h1>
            <div className="h-12 mb-6">
              <p className="text-xl md:text-2xl font-light">{displayText}<span className="animate-pulse">|</span></p>
            </div>
            <p className="text-lg mb-8 text-blue-700">
              Our comprehensive IT consulting solutions can drive innovation, efficiency, and automation through the integration of technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg">
                Get Consulation
              </button>
              <button className="bg-transparent hover:bg-blue-600 text-blue-700 hover:text-white font-semibold py-3 px-6 border border-blue-600 rounded-lg transition duration-300">
                Explore Services
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-lg"> {/* Increased max-w-md to max-w-lg */}
              <div className="absolute -inset-4 bg-blue-200 rounded-lg blur opacity-30 animate-pulse"></div>
              <div className="relative bg-white bg-opacity-50 backdrop-filter backdrop-blur-sm rounded-xl p-6 border border-blue-200 shadow-lg">
                <img 
                  src={TeamImage} 
                  alt="Team Collaboration" 
                  className="rounded-lg shadow-md w-full h-72 object-cover" /* Added fixed height and object-cover */
                />
                <div className="absolute -bottom-4 -right-4 bg-white rounded-lg p-2 shadow-lg">
                  <img 
                    src={HeroDashboard} 
                    alt="Data Visualization" 
                    className="h-20 w-20 rounded object-cover" /* Increased size from h-16 w-16 to h-20 w-20 */
                  />
                </div>
                <div className="absolute -top-4 -left-4 bg-white rounded-lg p-2 shadow-lg">
                  <img 
                    src={DataVisual} 
                    alt="Data Analytics" 
                    className="h-16 w-16 rounded object-cover" /* Added third image */
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;