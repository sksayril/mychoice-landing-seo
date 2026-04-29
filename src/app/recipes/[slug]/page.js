import { notFound } from "next/navigation";
import { recipes } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Clock, ChefHat, ArrowLeft } from "lucide-react";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const recipe = recipes.find((r) => r.slug === resolvedParams.slug);
  
  if (!recipe) {
    return { title: 'Recipe Not Found | MyChoice' };
  }

  return {
    title: `${recipe.title} | MyChoice Recipes`,
    description: recipe.description,
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      images: [recipe.image],
    },
  };
}

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    slug: recipe.slug,
  }));
}

export default async function RecipePost({ params }) {
  const resolvedParams = await params;
  const recipe = recipes.find((r) => r.slug === resolvedParams.slug);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-mychoice-cream">
      <Navbar />
      
      <article className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/recipes" className="inline-flex items-center text-mychoice-green font-bold hover:underline mb-8">
          <ArrowLeft className="mr-2 h-5 w-5" /> Back to Recipes
        </Link>
        
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6 font-serif leading-tight">
            {recipe.title}
          </h1>
          
          <div className="flex flex-wrap items-center text-gray-500 gap-6">
            <span className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm"><Clock className="h-5 w-5 mr-2 text-mychoice-yellow" /> {recipe.time}</span>
            <span className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm"><ChefHat className="h-5 w-5 mr-2 text-mychoice-yellow" /> {recipe.difficulty}</span>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden mb-12 shadow-xl h-[400px] md:h-[500px]">
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          <div className="prose prose-lg prose-green max-w-none text-gray-700 leading-relaxed">
            <p className="text-xl text-gray-600 mb-8 font-medium leading-relaxed border-l-4 border-mychoice-yellow pl-6">
              {recipe.description}
            </p>
            <div dangerouslySetInnerHTML={{ __html: recipe.content }} />
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
