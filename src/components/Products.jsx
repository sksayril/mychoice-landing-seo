"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Kachi Ghani Mustard Oil",
    description: "Premium cold-pressed mustard oil in a convenient bottle.",
    image: "/kachi ghani mustard Oil bottle.png",
    benefits: ["Rich in Omega-3", "Heart Healthy"]
  },
  {
    id: 2,
    name: "Mustard Oil Pouch",
    description: "Cold-pressed Kachi Ghani mustard oil in an economical pouch.",
    image: "/Kachi Ghani Mustard Oil Pouch.png",
    benefits: ["Pungent Flavor", "Natural Immunity"]
  },
  {
    id: 3,
    name: "Pure Mustard Oil Bottle",
    description: "100% pure cold-pressed mustard oil for traditional cooking.",
    image: "/Pure Kachi Ghani Mustard Oil_bottle.png",
    benefits: ["Maintains Digestion", "Boosts Energy"]
  },
  {
    id: 4,
    name: "Refined Sunflower Oil",
    description: "Light and easy to digest. Perfect for everyday cooking.",
    image: "/Refined Sunflower Oil_bottle.png",
    benefits: ["Vitamin A & D", "Light on Stomach"]
  },
  {
    id: 5,
    name: "Refined Soyabean Oil Tin",
    description: "High-quality refined soyabean oil in a bulk tin.",
    image: "/Refined Soyabean Oil Tin.png",
    benefits: ["High Smoke Point", "Rich in Omega-6"]
  },
  {
    id: 6,
    name: "Refined Rice Bran Oil",
    description: "Nutritious rice bran oil packed with natural antioxidants.",
    image: "/Refined Rice Bran Oil_bottle.png",
    benefits: ["Lowers Cholesterol", "Oryzanol Rich"]
  },
  {
    id: 7,
    name: "Palm Oil Bottle",
    description: "Versatile palm oil for baking, frying, and cooking.",
    image: "/Palm Oil_bottle.png",
    benefits: ["Rich in Vitamin E", "Trans Fat Free"]
  },
  {
    id: 8,
    name: "Vanaspati Oil Pouch",
    description: "Premium vanaspati for rich texture in sweets and curries.",
    image: "/Vanaspati oil Pouch.png",
    benefits: ["Perfect for Sweets", "Rich Taste"]
  }
];

export default function Products() {
  return (
    <section id="products" className="py-24 bg-mychoice-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-mychoice-green font-serif mb-4">Our Premium Products</h2>
          <div className="h-1 w-24 bg-mychoice-yellow mx-auto rounded mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our range of high-quality cooking oils crafted to bring out the best flavors in your meals while taking care of your family's health.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (index % 4) * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow border border-gray-100 flex flex-col"
            >
              <div className="h-56 p-6 flex justify-center items-center relative bg-gradient-to-b from-gray-50 to-white border-b border-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain transition-transform duration-500 hover:scale-110 drop-shadow-md"
                />
                <div className="absolute top-3 right-3 bg-mychoice-yellow text-mychoice-darkgreen text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  100% Pure
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-mychoice-green mb-2 font-serif">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">{product.description}</p>
                
                <ul className="space-y-1.5 mb-6">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-xs font-medium text-gray-700">
                      <ShieldCheck className="h-3.5 w-3.5 text-mychoice-green mr-1.5 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                
                <button className="w-full py-2.5 rounded-lg border-2 border-mychoice-green text-mychoice-green font-bold text-sm hover:bg-mychoice-green hover:text-white transition-colors mt-auto">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
