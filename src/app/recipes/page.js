import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { recipes } from "@/lib/data";
import Link from "next/link";
import { Clock, ChefHat, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Recipes | MyChoice Premium Cooking Oils",
  description: "Explore our collection of delicious, healthy recipes perfected with MyChoice premium cooking oils.",
};

export default function RecipesIndex() {
  return (
    <main className="min-h-screen bg-mychoice-cream/30">
      <Navbar />
      
      <div className="pt-32 pb-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-mychoice-green font-serif mb-6">Cooking with MyChoice</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our entire collection of recipes. From authentic curries to crispy fries, make every meal special and healthy.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col overflow-hidden group"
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
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-mychoice-green mb-2 font-serif line-clamp-2">{recipe.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">{recipe.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                    <span className="flex items-center"><Clock className="h-4 w-4 mr-1.5 text-mychoice-yellow" /> {recipe.time}</span>
                    <span className="flex items-center"><ChefHat className="h-4 w-4 mr-1.5 text-mychoice-yellow" /> {recipe.difficulty}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
