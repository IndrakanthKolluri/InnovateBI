// components/Metrics.js
import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const Metrics = () => {
  const metrics = [
    { value: 250, label: 'Projects Completed', suffix: '+' },
    { value: 15, label: 'Years of Experience', suffix: '+' },
    { value: 98, label: 'Happy Clients', suffix: '%' },
  ];

  const clients = [
    { name: 'Client 1', logo: 'https://via.placeholder.com/150x80/1e40af/ffffff?text=Client+1' },
    { name: 'Client 2', logo: 'https://via.placeholder.com/150x80/1e40af/ffffff?text=Client+2' },
    { name: 'Client 3', logo: 'https://via.placeholder.com/150x80/1e40af/ffffff?text=Client+3' },
    { name: 'Client 4', logo: 'https://via.placeholder.com/150x80/1e40af/ffffff?text=Client+4' },
    { name: 'Client 5', logo: 'https://via.placeholder.com/150x80/1e40af/ffffff?text=Client+5' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted by Industry Leaders</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've helped businesses of all sizes achieve their goals through data-driven solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 shadow-md"
            >
              <div className="text-5xl font-bold text-blue-900 mb-2">
                <CountUp end={metric.value} duration={3} suffix={metric.suffix} />
              </div>
              <div className="text-xl text-gray-700">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {clients.map((client, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="grayscale hover:grayscale-0 transition-all duration-300"
            >
              <img src={client.logo} alt={client.name} className="h-12 md:h-16 w-auto object-contain" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Metrics;