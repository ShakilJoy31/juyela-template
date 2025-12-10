"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ImQuotesLeft } from "react-icons/im";

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Bride",
      location: "New York, NY",
      rating: 5,
      content: "The custom engagement ring exceeded all expectations. The attention to detail and personalized service made the entire experience unforgettable. Every time I look at my ring, I'm reminded of their exceptional craftsmanship.",
      image: "👰",
      ring: "Custom Diamond Ring"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Anniversary Gift",
      location: "Los Angeles, CA",
      rating: 5,
      content: "I worked with Juyela to create a 25th anniversary necklace for my wife. The design process was seamless, and the final piece brought tears to her eyes. The quality is exceptional and the service was beyond compare.",
      image: "🎁",
      ring: "Pearl & Diamond Necklace"
    },
    {
      id: 3,
      name: "Emily & James Wilson",
      role: "Wedding Bands",
      location: "Chicago, IL",
      rating: 5,
      content: "Our matching wedding bands are absolutely perfect. The craftsmanship is evident in every detail. The team guided us through the process with patience and expertise. We couldn't be happier with our choice!",
      image: "💑",
      ring: "Custom Wedding Bands"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-purple-900 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-white/20 rounded-full font-semibold text-sm mb-4 backdrop-blur-sm">
            Client Stories
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Love Stories <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">Preserved in Gold</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover how our creations have become part of cherished memories and lifelong commitments.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20"
          >
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              {/* Client Image & Info */}
              <div className="flex-shrink-0 text-center lg:text-left">
                <div className="w-24 h-24 bg-gradient-to-r from-rose-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto lg:mx-0 shadow-lg">
                  {testimonials[currentTestimonial].image}
                </div>
                <h3 className="text-xl font-bold mb-1">{testimonials[currentTestimonial].name}</h3>
                <p className="text-rose-200 mb-1">{testimonials[currentTestimonial].role}</p>
                <p className="text-gray-400 text-sm mb-3">{testimonials[currentTestimonial].location}</p>
                <div className="flex items-center justify-center lg:justify-start gap-1 mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <FiStar key={i} className="text-amber-400 fill-current" />
                  ))}
                </div>
                <div className="bg-white/20 rounded-full px-4 py-2 text-sm font-medium">
                  {testimonials[currentTestimonial].ring}
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="flex-1 text-center lg:text-left">
                <ImQuotesLeft className="text-rose-400 text-3xl mb-4 mx-auto lg:mx-0" />
                <blockquote className="text-lg lg:text-xl text-gray-200 leading-relaxed mb-6">
                  &apos;{testimonials[currentTestimonial].content}&apos;
                </blockquote>
              </div>
            </div>
          </motion.div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 lg:-left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <FiChevronLeft className="text-xl" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 lg:-right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <FiChevronRight className="text-xl" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-rose-500 w-8' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: "4.9/5", label: "Average Rating" },
            { number: "2,500+", label: "Happy Clients" },
            { number: "98%", label: "Recommend Us" },
            { number: "15", label: "Years of Excellence" }
          ].map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-2">{metric.number}</div>
              <div className="text-gray-300 font-medium">{metric.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;