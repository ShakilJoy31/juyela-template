"use client";
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP, FaTiktok } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail, FiHeart } from "react-icons/fi";
import { IoDiamond, IoShieldCheckmark, IoStar } from "react-icons/io5";
import { GiGemNecklace } from "react-icons/gi";
import { GiGoldStack } from "react-icons/gi";
import Paragraph from "../reusable-components/Paragraph";
import Heading from "../reusable-components/Heading";
import Link from "next/link";
import Button from "../reusable-components/Button";
import InputField from "../ui/input";
import Image from "next/image";
import jewelryLogo from '../../../public/juyela-logo.png';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-purple-900 to-rose-900 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 text-6xl animate-float">💎</div>
        <div className="absolute top-40 right-20 text-5xl animate-float" style={{ animationDelay: '2s' }}>✨</div>
        <div className="absolute bottom-40 left-1/4 text-4xl animate-float" style={{ animationDelay: '4s' }}>🌟</div>
        <div className="absolute bottom-20 right-1/3 text-5xl animate-float" style={{ animationDelay: '1s' }}>🔮</div>
      </div>

      {/* Sparkle Overlay */}
      <div className="absolute inset-0 opacity-5 bg-gradient-to-r from-transparent via-rose-500/10 to-transparent"></div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 pt-20 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 relative z-10">

        {/* Company Info & Contact */}
        <div className="lg:col-span-2 xl:col-span-2">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-600 to-purple-700 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Image
                    src={jewelryLogo}
                    alt={'Juyela Logo'}
                    width={40}
                    height={40}
                    className="w-10 h-10 filter brightness-0 invert"
                  />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-rose-600 to-purple-600 rounded-2xl blur opacity-30"></div>
              </div>
              <div>
                <Heading className="font-bold text-3xl bg-gradient-to-r from-white to-rose-200 bg-clip-text text-transparent">
                  Juyela
                </Heading>
                <Paragraph className="text-rose-200 text-sm font-medium">Timeless Elegance</Paragraph>
              </div>
            </div>

            <Paragraph className="text-lg mb-8 text-gray-300 leading-relaxed max-w-2xl">
              Crafting extraordinary jewelry since 2010. Each piece tells a story of passion, precision, and perfection. 
              We believe in creating heirlooms that transcend generations.
            </Paragraph>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-rose-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-rose-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <FiMapPin className="text-white text-lg" />
              </div>
              <div>
                <Heading className="font-bold mb-2 text-white text-sm">FLAGSHIP BOUTIQUE</Heading>
                <Paragraph className="text-gray-300 text-sm leading-relaxed">
                  123 Diamond District<br />
                  Luxury Avenue<br />
                  Metropolitan City, 10001
                </Paragraph>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <FiPhone className="text-white text-lg" />
              </div>
              <div>
                <Heading className="font-bold mb-2 text-white text-sm">CONCIERGE SERVICE</Heading>
                <Paragraph className="text-gray-300 text-sm">
                  <span className="text-2xl font-bold text-white block mb-1">1-800-JUYELA</span>
                  Mon-Sat: 10AM - 8PM<br />
                  Sun: 12PM - 6PM
                </Paragraph>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-4">
            {[
              { icon: <IoShieldCheckmark />, text: "Lifetime Warranty", color: "from-emerald-500 to-emerald-700" },
              { icon: <IoDiamond />, text: "Certified Stones", color: "from-rose-500 to-rose-700" },
              { icon: <IoStar />, text: "5-Star Rated", color: "from-amber-500 to-amber-600" },
              { icon: <FiHeart />, text: "Ethical Sourcing", color: "from-purple-500 to-purple-700" }
            ].map((item, index) => (
              <div key={index} className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${item.color} rounded-full text-white text-xs font-semibold shadow-lg`}>
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Collections */}
        <div>
          <Heading className="font-bold mb-6 text-white text-lg border-l-4 border-rose-500 pl-3 flex items-center gap-2">
            <GiGemNecklace className="text-rose-400" />
            Collections
          </Heading>
          <ul className="space-y-3">
            {[
              "Engagement Rings",
              "Wedding Bands",
              "Diamond Jewelry",
              "Pearl Collection",
              "Vintage Inspired",
              "Modern Classics",
              "Custom Designs",
              "Limited Editions"
            ].map((item, index) => (
              <li key={index} className="group">
                <Link href="#" className="text-sm text-gray-400 hover:text-white cursor-pointer duration-200 flex items-center gap-3 group-hover:translate-x-2 transform transition-all">
                  <div className="w-2 h-2 bg-rose-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <Heading className="font-bold mb-6 text-white text-lg border-l-4 border-purple-500 pl-3 flex items-center gap-2">
            <GiGoldStack className="text-purple-400" />
            Services
          </Heading>
          <ul className="space-y-3">
            {[
              "Custom Design",
              "Ring Sizing",
              "Jewelry Repair",
              "Stone Replacement",
              "Appraisal Services",
              "Cleaning & Maintenance",
              "Insurance Consultation",
              "Virtual Try-On"
            ].map((item, index) => (
              <li key={index} className="group">
                <Link href="#" className="text-sm text-gray-400 hover:text-white cursor-pointer duration-200 flex items-center gap-3 group-hover:translate-x-2 transform transition-all">
                  <div className="w-2 h-2 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter & Support */}
        <div className="lg:col-span-2 xl:col-span-1">
          <div className="bg-gradient-to-br from-rose-900/50 to-purple-900/50 rounded-3xl p-6 border border-white/10 backdrop-blur-sm">
            <Heading className="font-bold mb-4 text-white text-lg flex items-center gap-2">
              <FiMail className="text-amber-400" />
              Exclusive Updates
            </Heading>
            <Paragraph className="text-sm mb-6 text-gray-300">
              Be the first to know about new collections, exclusive events, and special promotions.
            </Paragraph>

            <div className="space-y-4">
              <InputField
                name="email"
                type="email"
                placeholder="Your email address"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-rose-500 transition-colors"
              />
              <Button className="w-full bg-gradient-to-r from-rose-600 to-purple-700 hover:from-rose-700 hover:to-purple-800 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                Subscribe Now
              </Button>
            </div>

            {/* Personal Consultation */}
            <div className="mt-6 p-4 bg-gradient-to-r from-amber-600/20 to-rose-600/20 rounded-xl border border-amber-500/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center animate-pulse">
                  <FiPhone className="text-white text-lg" />
                </div>
                <div>
                  <Heading className="font-bold text-white text-sm">PERSONAL CONSULTATION</Heading>
                  <Paragraph className="text-amber-300 text-xs">Schedule a private viewing</Paragraph>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media & Bottom Bar */}
      <div className="border-t border-white/10 pt-8 pb-6">
        <div className="container mx-auto px-4">
          {/* Social Media & Payment Methods */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-6">
            <div className="flex items-center gap-4">
              <Paragraph className="text-gray-400 font-semibold">Follow Our Sparkle:</Paragraph>
              <div className="flex gap-3">
                {[
                  { icon: <FaInstagram />, color: "hover:bg-pink-600", href: "#" },
                  { icon: <FaFacebookF />, color: "hover:bg-blue-600", href: "#" },
                  { icon: <FaTwitter />, color: "hover:bg-sky-500", href: "#" },
                  { icon: <FaPinterestP />, color: "hover:bg-red-600", href: "#" },
                  { icon: <FaTiktok />, color: "hover:bg-black", href: "#" }
                ].map((social, index) => (
                  <Link
                    key={index}
                    href={social.href}
                    className={`w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110 hover:shadow-xl ${social.color}`}
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </div>

            {/* Security Badges */}
            <div className="flex items-center gap-4">
              <Paragraph className="text-gray-400 font-semibold">Secure Payments:</Paragraph>
              <div className="flex gap-3">
                {["💳", "🔒", "🛡️", "⭐"].map((badge, index) => (
                  <div key={index} className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center text-xl">
                    {badge}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Links & Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/10">
            <Paragraph className="text-gray-400 text-sm text-center md:text-left">
              © 2024 Juyela. Crafting dreams into reality. 💎
            </Paragraph>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                "Privacy Policy", 
                "Terms of Service", 
                "Return Policy", 
                "Warranty",
                "Careers",
                "Sustainability"
              ].map((item, index) => (
                <Link
                  key={index}
                  href="#"
                  className="text-gray-400 hover:text-white text-xs font-medium transition-colors duration-200 hover:underline"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-6 right-6 z-50 lg:hidden">
        <button className="w-14 h-14 bg-gradient-to-r from-rose-600 to-purple-700 rounded-2xl shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 animate-bounce">
          <FiPhone className="text-lg" />
        </button>
      </div>

      {/* Emergency Jewelry Care Banner */}
      <div className="bg-gradient-to-r from-amber-600 to-rose-600 py-3">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <IoDiamond className="text-white text-lg" />
              </div>
              <Paragraph className="text-white font-semibold text-sm">
                Emergency Jewelry Repair & Cleaning Available
              </Paragraph>
            </div>
            <Button size="sm" variant="secondary" className="whitespace-nowrap bg-white text-rose-600 hover:bg-rose-50">
              Schedule Service
            </Button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
}