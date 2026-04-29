"use client";

import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import { posts } from "@/lib/data";

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-mychoice-green font-serif mb-4">Latest from Our Blog</h2>
            <div className="h-1 w-24 bg-mychoice-yellow rounded mb-6"></div>
            <p className="text-lg text-gray-600">
              Stay updated with health tips, delicious recipes, and insights on how to make the best dietary choices for your family.
            </p>
          </div>
          <Link href="/blog" className="hidden md:flex items-center text-mychoice-green font-bold hover:text-mychoice-darkgreen transition-colors mt-6 md:mt-0">
            View All Posts <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.slice(0, 6).map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Link href={`/blog/${post.slug}`} className="group block cursor-pointer h-full">
                <div className="rounded-2xl overflow-hidden mb-6 relative h-60 shadow-md">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-mychoice-green text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>
                
                <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                  <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" /> {post.date}</span>
                  <span className="flex items-center"><User className="h-4 w-4 mr-1" /> {post.author}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-mychoice-green transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <span className="inline-flex items-center text-mychoice-yellow font-bold group-hover:underline">
                  Read More <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link href="/blog" className="inline-flex items-center justify-center px-6 py-3 border-2 border-mychoice-green text-mychoice-green font-bold rounded-lg hover:bg-mychoice-green hover:text-white transition-colors">
            View All Posts <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
