"use client";
import { motion } from "framer-motion";
import { FiCheck, FiAward, FiShield, FiEye } from "react-icons/fi";

const DiamondQuality = () => {
  const qualityFeatures = [
    {
      icon: <FiAward className="text-2xl" />,
      title: "GIA Certified",
      description: "All diamonds certified by Gemological Institute of America",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FiShield className="text-2xl" />,
      title: "Conflict-Free",
      description: "Ethically sourced from certified Kimberley Process suppliers",
      color: "from-emerald-500 to-green-500"
    },
    {
      icon: <FiEye className="text-2xl" />,
      title: "Expert Inspection",
      description: "Each piece inspected by master jewelers for perfection",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FiCheck className="text-2xl" />,
      title: "Lifetime Warranty",
      description: "Comprehensive warranty covering craftsmanship and stones",
      color: "from-amber-500 to-orange-500"
    }
  ];

  const diamondGrades = [
    { grade: "Color", value: "D-F", description: "Colorless - Exceptional White" },
    { grade: "Clarity", value: "IF-VVS", description: "Internally Flawless" },
    { grade: "Cut", value: "Excellent", description: "Ideal Proportions" },
    { grade: "Carat", value: "0.5-5ct", description: "Various Sizes Available" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full font-semibold text-sm mb-4">
            Diamond Excellence
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Uncompromising Quality
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every diamond in our collection meets the highest standards of quality, 
            certified by world-renowned gemological institutions.
          </p>
        </motion.div>

        {/* Quality Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {qualityFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group"
            >
              <div className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Diamond Grades */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-amber-50 to-rose-50 rounded-3xl p-8 lg:p-12 border border-amber-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {diamondGrades.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100">
                  <div className="text-3xl font-bold text-amber-600 mb-2">{item.value}</div>
                  <div className="font-semibold text-gray-900 mb-2">{item.grade}</div>
                  <div className="text-sm text-gray-600">{item.description}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Certification Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-8"
          >
            <div className="inline-flex items-center gap-4 bg-white rounded-full px-6 py-3 shadow-lg border border-amber-200">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <FiAward className="text-white text-xl" />
              </div>
              <div className="text-left">
                <div className="font-bold text-gray-900">GIA Certified Diamonds</div>
                <div className="text-sm text-gray-600">World&apos;s Trusted Diamond Grading</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DiamondQuality;