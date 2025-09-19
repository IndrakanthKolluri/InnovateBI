// components/Testimonials.js
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CTO, TechCorp Inc.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1587&q=80',
      content: 'InnovativeBI transformed our data infrastructure, giving us insights we never thought possible. Their team is knowledgeable and responsive.',
    },
    {
      name: 'Michael Chen',
      role: 'Data Director, Global Retail',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
      content: 'The AI solutions implemented by InnovativeBI have reduced our operational costs by 35% while improving customer satisfaction.',
    },
    {
      name: 'Elena Rodriguez',
      role: 'CEO, HealthPlus Network',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1762&q=80',
      content: 'Working with InnovativeBI was a game-changer for our organization. Their expertise in healthcare data analytics is unmatched.',
    },
  ];

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const navigate = (newDirection) => {
    setDirection(newDirection);
    if (newDirection === 1) {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    } else {
      setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-blue-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto h-80 overflow-hidden">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center text-center p-6"
            >
              <div className="mb-6">
                <div className="relative inline-block">
                  <img 
                    src={testimonials[current].image} 
                    alt={testimonials[current].name} 
                    className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-blue-300"
                  />
                  <div className="absolute -top-2 -right-2 bg-teal-500 rounded-full p-1">
                    <Quote size={16} className="text-white" />
                  </div>
                </div>
              </div>
              
              <p className="text-xl italic mb-6 max-w-2xl">
                "{testimonials[current].content}"
              </p>
              
              <div>
                <h3 className="text-2xl font-semibold">{testimonials[current].name}</h3>
                <p className="text-blue-200">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <button 
            onClick={() => navigate(-1)}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-blue-800 hover:bg-blue-700 p-2 rounded-full transition-colors duration-300"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => navigate(1)}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-blue-800 hover:bg-blue-700 p-2 rounded-full transition-colors duration-300"
          >
            <ChevronRight size={24} />
          </button>

          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > current ? 1 : -1);
                  setCurrent(index);
                }}
                className={`w-3 h-3 rounded-full ${current === index ? 'bg-teal-500' : 'bg-blue-700'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;