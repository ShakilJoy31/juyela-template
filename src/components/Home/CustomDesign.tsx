"use client";
import { motion } from "framer-motion";
import Button from "../reusable-components/Button";
import { FiUsers } from "react-icons/fi";
import { FaSketch } from "react-icons/fa";
import { GiBatwingEmblem } from "react-icons/gi";
import { FaBox } from "react-icons/fa";

const CustomDesign = () => {
  const designSteps = [
    {
      step: "01",
      icon: <FiUsers className="text-2xl" />,
      title: "Consultation",
      description: "Share your vision with our design experts",
      color: "from-blue-500 to-cyan-500"
    },
    {
      step: "02",
      icon: <FaSketch className="text-2xl" />,
      title: "Design Sketch",
      description: "Receive detailed 3D renderings of your piece",
      color: "from-purple-500 to-pink-500"
    },
    {
      step: "03",
      icon: <GiBatwingEmblem className="text-2xl" />,
      title: "Stone Selection",
      description: "Choose from our curated collection of gems",
      color: "from-amber-500 to-orange-500"
    },
    {
      step: "04",
      icon: <FaBox className="text-2xl" />,
      title: "Delivery",
      description: "Receive your bespoke creation, perfectly crafted",
      color: "from-emerald-500 to-green-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-rose-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-semibold text-sm mb-6">
              Bespoke Creation
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Create Your <span className="bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent">Masterpiece</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Transform your vision into a timeless heirloom. Our master jewelers will guide you through 
              every step of creating a piece that&apos;s uniquely yours.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">Personalized Design Process</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-rose-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">3D Visualization Before Creation</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">Lifetime Craftsmanship Warranty</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="primary" className="bg-gradient-to-r from-purple-600 to-rose-700">
                Start Your Design
              </Button>
              <Button size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white">
                View Portfolio
              </Button>
            </div>
          </motion.div>

          {/* Design Process Steps */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {designSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {step.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-2xl font-bold text-gray-300">{step.step}</span>
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: "500+", label: "Custom Designs" },
            { number: "98%", label: "Client Satisfaction" },
            { number: "15", label: "Master Jewelers" },
            { number: "4-6", label: "Weeks Delivery" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CustomDesign;