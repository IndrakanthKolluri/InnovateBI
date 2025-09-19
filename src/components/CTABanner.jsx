// components/CTABanner.js
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CTABanner = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Let's Create a Roadmap for Business Success
          </h2>
          <p className="text-xl max-w-3xl mx-auto">
            Ready to transform your business with data-driven insights? Get started with a free consultation today.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              scale: [1, 1.05, 1],
              transition: { 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut"
              }
            }}
            className="bg-white text-blue-600 font-bold py-4 px-8 rounded-lg inline-flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Get Started <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;