"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const JewelryCategories = () => {
  const categories = [
    {
      name: "Engagement Rings",
      description: "Symbolize your eternal love with our exquisite diamond rings",
      image: "💍",
      count: "150+ Designs",
      color: "from-blue-500 to-cyan-500",
      href: "/engagement-rings"
    },
    {
      name: "Wedding Bands",
      description: "Timeless bands that celebrate your lifelong commitment",
      image: "💫",
      count: "80+ Styles",
      color: "from-amber-500 to-orange-500",
      href: "/wedding-bands"
    },
    {
      name: "Necklaces",
      description: "Elegant pieces that accentuate your natural beauty",
      image: "📿",
      count: "200+ Pieces",
      color: "from-purple-500 to-pink-500",
      href: "/necklaces"
    },
    {
      name: "Earrings",
      description: "Sparkling accents that frame your face with brilliance",
      image: "✨",
      count: "120+ Pairs",
      color: "from-rose-500 to-red-500",
      href: "/earrings"
    },
    {
      name: "Bracelets",
      description: "Graceful adornments for your wrist, crafted to perfection",
      image: "🪄",
      count: "90+ Designs",
      color: "from-emerald-500 to-green-500",
      href: "/bracelets"
    },
    {
      name: "Custom Design",
      description: "Create a unique piece that tells your personal story",
      image: "🎨",
      count: "Bespoke",
      color: "from-indigo-500 to-purple-500",
      href: "/custom-design"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-rose-100 text-rose-600 rounded-full font-semibold text-sm mb-4">
            Explore Collections
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Curated For Every <span className="bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">Occasion</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our meticulously crafted collections, each designed to celebrate life&apos;s most precious moments.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Link href={category.href}>
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-gray-50">
                  {/* Category Icon */}
                  <div className={`w-20 h-20 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center text-white text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {category.image}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-rose-600 group-hover:to-purple-600 group-hover:bg-clip-text">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-500">
                      {category.count}
                    </span>
                    <div className="w-10 h-10 bg-gray-100 group-hover:bg-gradient-to-r group-hover:from-rose-600 group-hover:to-purple-600 rounded-full flex items-center justify-center text-gray-400 group-hover:text-white transition-all duration-300">
                      <FiArrowRight className="transform group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-3xl p-8 border border-rose-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Can&apos;t Find What You&apos;re Looking For?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our personal shoppers are here to help you find or create the perfect piece.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-rose-600 to-purple-700 hover:from-rose-700 hover:to-purple-800 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105">
                Book Personal Shopping
              </button>
              <button className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300">
                Contact Expert
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default JewelryCategories;