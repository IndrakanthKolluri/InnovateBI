// components/About.js
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Users, Target, Clock } from 'lucide-react';

const About = () => {
  const strengths = [
    {
      icon: <Target size={24} className="text-teal-500" />,
      title: 'Agility',
      description: 'Quick adaptation to changing market conditions and customer needs.',
    },
    {
      icon: <Users size={24} className="text-blue-500" />,
      title: 'Support',
      description: 'Dedicated team providing 24/7 support and guidance.',
    },
    {
      icon: <CheckCircle size={24} className="text-purple-500" />,
      title: 'Expertise',
      description: 'Deep industry knowledge and technical proficiency.',
    },
    {
      icon: <Clock size={24} className="text-pink-500" />,
      title: 'Efficiency',
      description: 'Streamlined processes that deliver results faster.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80" 
                alt="InnovativeBI Team" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-purple-500 rounded-2xl opacity-20 blur-xl -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Choose InnovativeBI?</h2>
            <p className="text-lg text-gray-600">
              With over 15 years of experience, we've helped businesses transform their operations through cutting-edge technology and data-driven insights. Our team of experts is dedicated to delivering solutions that drive real business value.
            </p>
            
            <div className="space-y-4">
              {strengths.map((strength, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 mt-1 bg-blue-50 p-2 rounded-lg">
                    {strength.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{strength.title}</h3>
                    <p className="text-gray-600">{strength.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;