import { notFound } from "next/navigation";
import { posts } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = posts.find((p) => p.slug === resolvedParams.slug);
  
  if (!post) {
    return { title: 'Post Not Found | MyChoice' };
  }

  return {
    title: `${post.title} | MyChoice Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }) {
  const resolvedParams = await params;
  const post = posts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-mychoice-cream">
      <Navbar />
      
      <article className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/#blog" className="inline-flex items-center text-mychoice-green font-bold hover:underline mb-8">
          <ArrowLeft className="mr-2 h-5 w-5" /> Back to Home
        </Link>
        
        <div className="mb-8">
          <span className="bg-mychoice-yellow text-mychoice-darkgreen text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {post.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6 mb-6 font-serif leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center text-gray-500 gap-6">
            <span className="flex items-center"><Calendar className="h-5 w-5 mr-2 text-mychoice-green" /> {post.date}</span>
            <span className="flex items-center"><User className="h-5 w-5 mr-2 text-mychoice-green" /> {post.author}</span>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden mb-12 shadow-xl h-[400px] md:h-[500px]">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="prose prose-lg prose-green max-w-none text-gray-700 leading-relaxed">
          <p className="text-xl text-gray-600 mb-8 font-medium leading-relaxed border-l-4 border-mychoice-yellow pl-6">
            {post.excerpt}
          </p>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </article>

      <Footer />
    </main>
  );
}
