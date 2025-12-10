"use client";
import { motion } from "framer-motion";
import Button from "../reusable-components/Button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 text-6xl">💎</div>
        <div className="absolute top-40 right-20 text-5xl">✨</div>
        <div className="absolute bottom-40 left-1/4 text-4xl">🌟</div>
        <div className="absolute bottom-20 right-1/3 text-5xl">🔮</div>
      </div>

      <div className="container mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block px-4 py-2 bg-rose-100 text-rose-700 rounded-full text-sm font-semibold mb-6"
            >
              ✨ Limited Edition Collection
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Where
              <span className="bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent"> Elegance </span>
              Meets
              <span className="bg-gradient-to-r from-amber-500 to-rose-500 bg-clip-text text-transparent"> Perfection</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed"
            >
              Discover our exquisite collection of handcrafted jewelry, where every piece tells a story of timeless beauty and unparalleled craftsmanship.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button size="lg" variant="primary" className="bg-gradient-to-r from-rose-600 to-purple-700">
                Explore Collection
              </Button>
              <Button size="lg" variant="outline" className="border-rose-600 text-rose-600 hover:bg-rose-600 hover:text-white">
                Book Consultation
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-6 text-sm text-gray-600"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
                <span>Free Worldwide Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                <span>Lifetime Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span>Certified Diamonds</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-rose-100 to-purple-100 rounded-3xl p-8 shadow-2xl">
              {/* Main Jewelry Display */}
              <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
                <div className="w-full h-64 bg-gradient-to-br from-amber-200 to-rose-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">💍</div>
                    <p className="text-gray-600 font-semibold">Exquisite Diamond Ring</p>
                    <p className="text-rose-600 font-bold text-lg">$2,499</p>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 bg-rose-500 text-white px-4 py-2 rounded-full font-bold shadow-2xl transform rotate-12">
                Best Seller
              </div>
              <div className="absolute -bottom-4 -right-4 bg-amber-500 text-white px-4 py-2 rounded-full font-bold shadow-2xl transform -rotate-6">
                Limited Edition
              </div>

              {/* Decorative Dots */}
              <div className="absolute top-1/2 left-4 w-3 h-3 bg-rose-400 rounded-full animate-ping"></div>
              <div className="absolute bottom-1/4 right-6 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 flex flex-col items-center"
      >
        <span className="text-sm mb-2">Scroll to Explore</span>
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-300 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;