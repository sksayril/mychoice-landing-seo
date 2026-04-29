import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "@/lib/data";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Blog | MyChoice Premium Cooking Oils",
  description: "Read our latest articles on cooking tips, health benefits, and delicious recipes using MyChoice cooking oils.",
};

export default function BlogIndex() {
  return (
    <main className="min-h-screen bg-mychoice-cream">
      <Navbar />
      
      <div className="pt-32 pb-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-mychoice-green font-serif mb-6">Our Cooking & Health Blog</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover all 50 of our expertly curated articles on heart-healthy cooking, traditional recipes, and the undeniable benefits of premium cold-pressed oils.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col overflow-hidden"
              >
                <Link href={`/blog/${post.slug}`} className="group block cursor-pointer flex-grow flex flex-col">
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-mychoice-green text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {post.category}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center text-xs text-gray-500 mb-3 space-x-4">
                      <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" /> {post.date}</span>
                      <span className="flex items-center"><User className="h-3.5 w-3.5 mr-1" /> {post.author}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-mychoice-green transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-6 flex-grow line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <span className="inline-flex items-center text-mychoice-yellow font-bold text-sm mt-auto group-hover:underline">
                      Read Article <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
