"use client";

import { motion } from "framer-motion";
import { Clock, ChefHat, ArrowRight } from "lucide-react";
import { recipes } from "@/lib/data";
import Link from "next/link";

export default function RecipesSection() {
  return (
    <section id="recipes" className="py-24 bg-mychoice-cream/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-mychoice-green font-serif mb-4">Cooking with MyChoice</h2>
          <div className="h-1 w-24 bg-mychoice-yellow mx-auto rounded mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover delicious, healthy recipes perfected with our premium range of cooking oils. 
            From traditional curries to crispy fried snacks, make every meal special.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {recipes.slice(0, 4).map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={recipe.image} 
                  alt={recipe.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <Link href={`/recipes/${recipe.slug}`} className="bg-mychoice-yellow text-mychoice-darkgreen px-6 py-2 rounded-full font-bold text-sm hover:bg-yellow-400 transition-transform transform hover:scale-105">
                    View Recipe
                  </Link>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-mychoice-green mb-2 font-serif line-clamp-2">{recipe.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{recipe.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <span className="flex items-center"><Clock className="h-4 w-4 mr-1.5 text-mychoice-yellow" /> {recipe.time}</span>
                  <span className="flex items-center"><ChefHat className="h-4 w-4 mr-1.5 text-mychoice-yellow" /> {recipe.difficulty}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link href="/recipes" className="inline-flex items-center justify-center px-8 py-3 bg-transparent border-2 border-mychoice-green text-mychoice-green font-bold rounded-lg hover:bg-mychoice-green hover:text-white transition-colors">
            Explore All Recipes <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
