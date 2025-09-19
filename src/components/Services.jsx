// components/Services.js
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Cloud, Shield, Cpu } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Brain size={48} className="text-teal-500" />,
      title: 'AI & Machine Learning',
      description: 'Harness the power of artificial intelligence to gain insights, automate processes, and drive innovation.',
    },
    {
      icon: <Cloud size={48} className="text-blue-500" />,
      title: 'Cloud Services',
      description: 'Scalable cloud solutions that grow with your business, ensuring reliability and performance.',
    },
    {
      icon: <Shield size={48} className="text-purple-500" />,
      title: 'Cybersecurity',
      description: 'Protect your data and systems with comprehensive security solutions tailored to your needs.',
    },
    {
      icon: <Cpu size={48} className="text-pink-500" />,
      title: 'Digital Modernization',
      description: 'Transform legacy systems into modern, efficient digital platforms that support your business goals.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer a comprehensive suite of services to help your business thrive in the digital age.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="mb-4 p-2 bg-blue-50 rounded-lg w-fit group-hover:bg-gradient-to-r group-hover:from-teal-100 group-hover:to-blue-100 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center text-blue-600 font-medium group-hover:text-teal-600 transition-colors duration-300"
              >
                See More <ArrowRight size={18} className="ml-1" />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;