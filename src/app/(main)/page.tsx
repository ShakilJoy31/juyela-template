import CustomDesign from "@/components/Home/CustomDesign";
import DiamondQuality from "@/components/Home/DiamondQuality";
import FeaturedCollection from "@/components/Home/FeaturedCollection";
import HeroSection from "@/components/Home/HeroSection";
import JewelryCategories from "@/components/Home/JewelryCategories";
import Testimonials from "@/components/Home/Testimonials";

import { generateDynamicMetadata } from "@/metadata/generateMetadata";

export async function generateMetadata() {
  return generateDynamicMetadata({
    title: "Juyela | Exquisite Jewelry & Diamonds",
    description: "Discover Juyela's exquisite collection of handcrafted jewelry, diamonds, and precious gems. Timeless pieces for every occasion with lifetime warranty and certified stones.",
    keywords: [
      "luxury jewelry", "diamond rings", "engagement rings", "precious gems",
      "handcrafted jewelry", "custom jewelry", "wedding bands", "necklaces",
      "earrings", "bracelets", "certified diamonds", "jewelry boutique",
      "fine jewelry", "jewelry design", "premium jewelry"
    ],
  });
}

const Home = async () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <FeaturedCollection />
      <DiamondQuality />
      <JewelryCategories />
      <CustomDesign />
      <Testimonials />
      
      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-rose-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Begin Your Jewelry Journey
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Whether you&apos;re celebrating love, marking a milestone, or indulging in timeless beauty, 
            let us help you find or create the perfect piece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-rose-600 to-purple-700 hover:from-rose-700 hover:to-purple-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              Book Private Consultation
            </button>
            <button className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300">
              Visit Our Boutique
            </button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
              <span>Complimentary Design Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span>Virtual Try-On Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span>Flexible Payment Options</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;