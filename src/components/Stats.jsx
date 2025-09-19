// components/Stats.js
import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

const Counter = ({ end, suffix, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (inView && !hasAnimated.current) {
      hasAnimated.current = true;
      let startTime = null;
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        const currentCount = Math.floor(progress * end);
        setCount(currentCount);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [end, inView, duration]);

  return (
    <div ref={ref} className="text-center p-4">
      <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{count}{suffix}</div>
    </div>
  );
};

const Stats = () => {
  return (
    <section className="py-12 md:py-16 bg-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="text-center">
            <Counter end={450} suffix="+" />
            <p className="text-gray-700 font-medium">Projects Completed</p>
          </div>
          <div className="text-center">
            <Counter end={15} suffix="+" />
            <p className="text-gray-700 font-medium">Years of Experience</p>
          </div>
          <div className="text-center">
            <Counter end={400} suffix="+" />
            <p className="text-gray-700 font-medium">Clients Worldwide</p>
          </div>
          <div className="text-center">
            <Counter end={25} suffix="+" />
            <p className="text-gray-700 font-medium">Expert Team Members</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;