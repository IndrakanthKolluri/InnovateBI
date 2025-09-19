// components/FAQ.js
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'What industries do you specialize in?',
      answer: 'We have extensive experience across multiple industries including healthcare, finance, retail, manufacturing, and technology. Our solutions are tailored to meet the specific needs and challenges of each sector.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity and scope. Simple implementations can take 4-6 weeks, while more comprehensive transformations may take 3-6 months. We provide detailed timelines after our initial consultation.',
    },
    {
      question: 'Do you provide ongoing support after implementation?',
      answer: 'Yes, we offer various support packages to ensure your systems continue to perform optimally. Our support includes regular updates, troubleshooting, and strategic guidance as your business evolves.',
    },
    {
      question: 'How do you ensure data security?',
      answer: 'We implement industry-standard security protocols including encryption, access controls, and regular security audits. Our team follows best practices for data protection and compliance with regulations like GDPR and HIPAA.',
    },
    {
      question: 'Can you integrate with our existing systems?',
      answer: 'Absolutely. We specialize in creating solutions that work seamlessly with your current technology stack. Our team will assess your systems and develop an integration strategy that minimizes disruption.',
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our services and processes.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full p-6 text-left font-medium text-gray-900 hover:bg-blue-50 transition-colors duration-300"
              >
                <span>{faq.question}</span>
                <motion.div
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={24} />
                </motion.div>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-600">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;