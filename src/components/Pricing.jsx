// components/Pricing.js
import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$2,499',
      period: '/month',
      description: 'Perfect for small businesses getting started with data analytics.',
      features: ['Basic data dashboard', 'Up to 5 data sources', 'Standard support', 'Monthly reports', '1 custom integration'],
      popular: false,
    },
    {
      name: 'Business',
      price: '$4,999',
      period: '/month',
      description: 'Ideal for growing businesses with more complex data needs.',
      features: ['Advanced analytics dashboard', 'Up to 15 data sources', 'Priority support', 'Weekly reports', '5 custom integrations', 'AI-powered insights'],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$9,999',
      period: '/month',
      description: 'For large organizations requiring custom solutions and dedicated support.',
      features: ['Custom dashboard solutions', 'Unlimited data sources', '24/7 dedicated support', 'Real-time reporting', 'Unlimited integrations', 'Advanced AI & ML capabilities', 'Custom development'],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pricing Plans</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that works best for your business. All plans include our core features with options to scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative rounded-2xl p-8 shadow-lg border transition-all duration-300 ${plan.popular ? 'border-teal-500 bg-gradient-to-b from-blue-50 to-white transform scale-105' : 'border-gray-200 bg-white'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-teal-500 text-white px-4 py-1 rounded-full flex items-center gap-1">
                  <Star size={16} fill="white" /> Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600">{plan.period}</span>
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check size={20} className="text-teal-500 mt-1 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 px-4 rounded-lg font-medium ${plan.popular ? 'bg-teal-500 hover:bg-teal-600 text-white' : 'bg-blue-100 hover:bg-blue-200 text-blue-800'} transition-colors duration-300`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;