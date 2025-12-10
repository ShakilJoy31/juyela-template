"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiSearch, 
  FiUser, 
  FiHeart, 
  FiPhone,
  FiMenu,
  FiX,
  FiShoppingBag,
} from "react-icons/fi";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import jewelryLogo from "../../../public/juyela-logo.png";
import { GiGoldStack } from "react-icons/gi";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartItems, ] = useState(3);
  const [wishlistItems, ] = useState(5);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10); 
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveCategory(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const categories = {
    "Rings": {
      subcategories: ["Engagement Rings", "Wedding Bands", "Diamond Rings", "Gemstone Rings", "Stackable Rings"],
      image: "/rings-category.jpg"
    },
    "Necklaces": {
      subcategories: ["Pendants", "Chokers", "Statement Necklaces", "Pearl Necklaces", "Gold Chains"],
      image: "/necklaces-category.jpg"
    },
    "Earrings": {
      subcategories: ["Stud Earrings", "Hoop Earrings", "Drop Earrings", "Diamond Earrings", "Statement Earrings"],
      image: "/earrings-category.jpg"
    },
    "Bracelets": {
      subcategories: ["Tennis Bracelets", "Bangles", "Charm Bracelets", "Cuff Bracelets", "Gold Bracelets"],
      image: "/bracelets-category.jpg"
    }
  };

  const navigationItems = [
    { name: "New Arrivals", href: "/new", isNew: true },
    { name: "Collections", href: "/collections" },
    { name: "Custom Design", href: "/custom", isHighlight: true },
    { name: "Diamonds", href: "/diamonds" },
    { name: "Gifts", href: "/gifts" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-rose-900 via-purple-900 to-amber-900 text-white py-2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full">
                <GiGoldStack className="text-amber-300 animate-spin" style={{ animationDuration: '3s' }} />
                <span>Free Shipping & Returns</span>
              </div>
              <div className="hidden lg:flex items-center space-x-2">
                <GiGoldStack className="text-rose-300" />
                <span className="font-semibold">Lifetime Warranty</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 mt-2 md:mt-0">
              <span className="text-amber-300 flex items-center space-x-1">
                <span className="w-2 h-2 bg-amber-300 rounded-full animate-ping"></span>
                <span>Limited Edition Pieces</span>
              </span>
              <button className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-all duration-200 text-xs">
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-200/50" 
          : "bg-white"
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <div 
                onClick={() => router.push('/')}
                className="flex items-center space-x-3 group cursor-pointer"
              >
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-600 to-purple-700 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:scale-105">
                    <Image 
                      src={jewelryLogo}
                      alt="Juyela Logo"
                      width={32}
                      height={32}
                      className="w-8 h-8 filter brightness-0 invert"
                    />
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-rose-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-1000 group-hover:duration-200"></div>
                </div>
                <div className="hidden md:block">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-rose-800 bg-clip-text text-transparent">
                    Juyela
                  </h1>
                  <p className="text-xs text-gray-600 font-medium">Timeless Elegance</p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-8" ref={dropdownRef}>
              {/* Categories Dropdown */}
              <div className="relative">
                <button
                  onMouseEnter={() => setActiveCategory("Rings")}
                  className="flex items-center space-x-1 py-2 text-gray-700 hover:text-rose-600 font-medium transition-colors duration-200"
                >
                  <span>Categories</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {activeCategory && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseLeave={() => setActiveCategory(null)}
                      className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50"
                    >
                      <div className="grid grid-cols-2 gap-4 p-6">
                        {Object.entries(categories).map(([category, data]) => (
                          <div key={category} className="space-y-2">
                            <h4 className="font-semibold text-gray-900 text-sm">{category}</h4>
                            <div className="space-y-1">
                              {data.subcategories.slice(0, 3).map((subcategory) => (
                                <button
                                  key={subcategory}
                                  className="block w-full text-left text-xs text-gray-600 hover:text-rose-600 transition-colors duration-200"
                                >
                                  {subcategory}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                        <button className="text-rose-600 hover:text-rose-700 font-medium text-sm transition-colors duration-200">
                          View All Categories →
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation Items */}
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative py-2 font-medium transition-all duration-200 ${
                    item.isHighlight 
                      ? "text-rose-600 font-semibold" 
                      : "text-gray-700 hover:text-rose-600"
                  } ${item.isNew ? "group" : ""}`}
                >
                  {item.name}
                  {item.isNew && (
                    <span className="absolute -top-2 -right-4 bg-rose-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                      New
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative" ref={searchRef}>
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 group"
                >
                  <FiSearch className="text-gray-600 group-hover:text-rose-600 transition-colors duration-200" />
                </button>

                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: 10 }}
                      className="absolute top-full right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4"
                    >
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Search diamonds, rings, collections..."
                          className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all duration-300"
                        />
                        <FiSearch className="absolute right-3 top-3 text-gray-400" />
                      </div>
                      <div className="mt-3 space-y-2">
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Popular Searches</div>
                        <div className="flex flex-wrap gap-2">
                          {["Diamond Ring", "Gold Necklace", "Pearl Earrings", "Engagement", "Custom Design"].map((term) => (
                            <button
                              key={term}
                              className="px-3 py-1 bg-gray-100 hover:bg-rose-100 text-gray-700 hover:text-rose-600 rounded-full text-xs transition-colors duration-200"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Wishlist */}
              <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 group relative">
                <FiHeart className="text-gray-600 group-hover:text-rose-500 transition-colors duration-200" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg">
                  {wishlistItems}
                </span>
              </button>

              {/* Cart */}
              <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 group relative">
                <FiShoppingBag className="text-gray-600 group-hover:text-rose-600 transition-colors duration-200" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg">
                  {cartItems}
                </span>
              </button>

              {/* Profile */}
              <button className="w-10 h-10 bg-gradient-to-br from-rose-600 to-purple-700 rounded-2xl shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 group">
                <FiUser className="text-white text-sm" />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="xl:hidden w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-105"
              >
                {isMenuOpen ? <FiX className="text-gray-600" /> : <FiMenu className="text-gray-600" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-white border-t border-gray-200"
            >
              <div className="container mx-auto px-4 py-6">
                {/* Categories */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(categories).map(([category]) => (
                      <button
                        key={category}
                        className="p-3 bg-gray-50 hover:bg-rose-50 rounded-xl text-gray-700 hover:text-rose-600 transition-all duration-200 text-left"
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Navigation Items */}
                <div className="space-y-3 mb-6">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-3 px-4 rounded-xl transition-all duration-200 ${
                        item.isHighlight 
                          ? "bg-rose-50 text-rose-600 font-semibold" 
                          : "text-gray-700 hover:bg-gray-50 hover:text-rose-600"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{item.name}</span>
                        {item.isNew && (
                          <span className="bg-rose-500 text-white text-xs px-2 py-1 rounded-full">
                            New
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Contact Info */}
                <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-2xl p-4 border border-rose-200">
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="flex items-center space-x-2 text-rose-700">
                      <FiPhone />
                      <span className="font-semibold">1-800-JUYELA</span>
                    </div>
                  </div>
                  <p className="text-rose-600 text-xs mt-2">Book a private consultation</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}