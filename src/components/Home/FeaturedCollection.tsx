"use client";
import { motion } from "framer-motion";
import Button from "../reusable-components/Button";

const FeaturedCollection = () => {
  const featuredItems = [
    {
      id: 1,
      name: "Eternal Diamond Ring",
      price: "$2,499",
      originalPrice: "$2,999",
      image: "/ring-1.jpg",
      category: "Engagement",
      material: "18K White Gold",
      stone: "2.5ct Diamond",
      isNew: true,
      isBestSeller: true
    },
    {
      id: 2,
      name: "Pearl Elegance Necklace",
      price: "$1,299",
      originalPrice: "$1,599",
      image: "/necklace-1.jpg",
      category: "Necklaces",
      material: "Sterling Silver",
      stone: "Akoya Pearls",
      isNew: true
    },
    {
      id: 3,
      name: "Golden Horizon Bracelet",
      price: "$899",
      originalPrice: "$1,099",
      image: "/bracelet-1.jpg",
      category: "Bracelets",
      material: "24K Gold Plated",
      stone: "Diamonds & Sapphires",
      isBestSeller: true
    },
    {
      id: 4,
      name: "Starlight Earrings",
      price: "$649",
      originalPrice: "$799",
      image: "/earrings-1.jpg",
      category: "Earrings",
      material: "Rose Gold",
      stone: "Moissanite",
      isNew: true
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-rose-100 text-rose-600 rounded-full font-semibold text-sm mb-4">
            Featured Collection
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Masterpieces of Craftsmanship
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Each piece in our collection is meticulously crafted to perfection, combining traditional techniques with contemporary design.
          </p>
        </motion.div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Image Container */}
              <div className="relative h-48 bg-gradient-to-br from-rose-50 to-purple-50 overflow-hidden">
                {/* Badges */}
                <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
                  {item.isNew && (
                    <span className="bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      New
                    </span>
                  )}
                  {item.isBestSeller && (
                    <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      Best Seller
                    </span>
                  )}
                </div>

                {/* Item Image Placeholder */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-4xl">💎</div>
                </div>

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-y-2">
                  <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <span className="text-rose-500 text-sm">❤️</span>
                  </button>
                  <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <span className="text-gray-600 text-sm">👁️</span>
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-rose-600 font-semibold">{item.category}</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-amber-400">⭐</span>
                    <span className="text-xs text-gray-500">4.9</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors">
                  {item.name}
                </h3>

                {/* Specifications */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Material:</span>
                    <span className="font-medium">{item.material}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Stone:</span>
                    <span className="font-medium">{item.stone}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-2xl font-bold text-gray-900">{item.price}</span>
                  {item.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">{item.originalPrice}</span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button size="sm" className="flex-1 bg-gradient-to-r from-rose-600 to-purple-700">
                    View Details
                  </Button>
                  <button className="w-10 h-10 bg-gray-100 hover:bg-rose-100 rounded-xl flex items-center justify-center transition-colors group">
                    <span className="text-gray-600 group-hover:text-rose-500">🛒</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="primary" className="bg-gradient-to-r from-rose-600 to-purple-700">
            View Complete Collection
          </Button>
          <p className="text-gray-600 mt-4">
            ✨ 500+ Unique Pieces • 💎 Certified Stones • 🚚 Free Shipping
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCollection;