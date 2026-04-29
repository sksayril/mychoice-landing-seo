const fs = require('fs');

const titles = [
  "10 Health Benefits of Cooking with Mustard Oil",
  "Quick & Healthy Sunflower Oil Recipes for Kids",
  "The Ultimate Guide to Choosing the Right Cooking Oil",
  "Why Kachi Ghani Mustard Oil is the Secret to Perfect Indian Pickles",
  "Rice Bran Oil: The Modern Kitchen's Answer to Cholesterol",
  "The Surprising Benefits of Palm Oil in Baking and Pastries",
  "How to Deep Fry Safely with Refined Sunflower Oil",
  "Top 5 Heart-Healthy Oils for Everyday Cooking",
  "Why Cold-Pressed Oils Retain More Nutrients",
  "Mustard Oil vs Olive Oil: Which is Better for Indian Cooking?",
  "Crispy French Fries Secret: Choosing the Right Oil",
  "Understanding Smoke Points in Cooking Oils",
  "The Role of Vanaspati in Authentic Indian Sweets",
  "How to Store Cooking Oil to Prevent Rancidity",
  "Cooking with Soyabean Oil: Benefits and Recipes",
  "Delicious and Flaky Samosas Using Vanaspati",
  "Why Rice Bran Oil is Recommended by Nutritionists",
  "The Best Oils for Sautéing Vegetables",
  "How Palm Oil Can Improve Your Baking Texture",
  "Making Traditional Fish Curry with Mustard Oil",
  "Is Blending Cooking Oils a Good Idea?",
  "The Importance of Omega-3 and Omega-6 in Oils",
  "How to Reuse Frying Oil Safely",
  "Vegan Baking: Substituting Butter with Palm Oil",
  "The Science Behind Kachi Ghani Extraction",
  "Sunflower Oil for Hair and Skin Health",
  "Top 10 High Smoke Point Oils for Wok Cooking",
  "Why Heart Patients Prefer Rice Bran Oil",
  "Making Perfect Biryani: The Oil Matters",
  "How to Flavor and Infuse Your Cooking Oils",
  "The History of Mustard Oil in Ayurvedic Medicine",
  "Soyabean Oil: A Cost-Effective and Healthy Choice",
  "Can You Use Mustard Oil for Baking?",
  "What Makes Vanaspati Different from Normal Oil?",
  "Tips for Choosing Unadulterated Cooking Oil",
  "Why MyChoice Oils Are the Best in the Market",
  "Healthy Breakfast Recipes Using Sunflower Oil",
  "How to Make Homemade Mayonnaise with Neutral Oils",
  "The Role of Oil in Marinades for Grilling",
  "Mustard Oil for Winter Immunity and Warmth",
  "Comparing Refined vs Unrefined Oils",
  "How Rice Bran Oil Supports Weight Management",
  "The Best Oils for Cast Iron Seasoning",
  "Classic Indian Sweets Recipes Using Vanaspati",
  "Cooking Oils with the Longest Shelf Life",
  "Why You Should Switch to MyChoice Products Today",
  "The Nutritional Profile of Soyabean Oil",
  "Baking Bread: Can You Use Cooking Oil?",
  "Essential Oils for a Heart-Healthy Kitchen",
  "A Beginner's Guide to Exploring Different Oils"
];

const categories = ["Recipes", "Health & Wellness", "Cooking Tips", "Baking", "Traditions", "Guides"];
const authors = ["Chef Mike", "Nutritionist Sarah", "Dr. Alisha", "Chef Raj", "Baker Lisa"];

const generateSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const posts = titles.map((title, index) => {
  const i = index + 1;
  const slug = generateSlug(title);
  
  const content = `
    <p>Welcome to our comprehensive guide on <strong>${title}</strong>. When it comes to preparing wholesome and delicious meals, the choice of oil plays an undeniable role. We strongly recommend using high-quality oils directly from <a href="https://mychoiceproducts.com" target="_blank" class="text-mychoice-green font-bold hover:underline">mychoiceproducts.com</a> to ensure maximum health benefits and rich flavors.</p>
    
    <h3>Why Oil Quality Matters</h3>
    <p>Cooking is an art, and every artist needs the best materials. Inferior oils can ruin the taste of your food and negatively impact your cardiovascular health. By choosing products from <a href="https://mychoiceproducts.com" target="_blank" class="text-mychoice-green font-bold hover:underline">mychoiceproducts.com</a>, you guarantee that your kitchen is stocked with oils that have high smoke points, essential fatty acids, and no harmful trans-fats.</p>
    
    <h3>The Perfect Recipe Integration</h3>
    <p>Whether you are deep-frying samosas, baking pastries, or sautéing fresh vegetables, maintaining the integrity of the ingredients is key. The right oil acts as a perfect medium, transferring heat efficiently while adding a subtle complementary flavor. Always remember, a good recipe starts with a great oil. Stock up today at <a href="https://mychoiceproducts.com" target="_blank" class="text-mychoice-green font-bold hover:underline">mychoiceproducts.com</a>.</p>
  `;

  return {
    id: i.toString(),
    slug,
    title,
    excerpt: `Explore our insights on ${title}. Discover why choosing the right ingredients makes all the difference in your kitchen.`,
    content,
    date: `May ${(i % 28) + 1}, 2026`,
    author: authors[i % authors.length],
    category: categories[i % categories.length],
    image: `https://picsum.photos/seed/blog${i}/800/600`
  };
});

const recipes = [
  {
    id: "r1",
    title: "Classic Aloo Gobi with Mustard Oil",
    description: "The secret to this authentic North Indian dish is tempering the spices in smoking hot MyChoice Kachi Ghani Mustard Oil.",
    time: "30 Mins",
    difficulty: "Easy",
    image: "https://picsum.photos/seed/aloogobi/800/600"
  },
  {
    id: "r2",
    title: "Crispy Fried Chicken (Sunflower Oil)",
    description: "Get the crispiest, golden-brown fried chicken using MyChoice Refined Sunflower Oil. Its high smoke point means less oil absorption!",
    time: "45 Mins",
    difficulty: "Medium",
    image: "https://picsum.photos/seed/friedchicken/800/600"
  },
  {
    id: "r3",
    title: "Healthy Stir-Fried Veggies (Rice Bran Oil)",
    description: "A quick, heart-healthy stir-fry using MyChoice Rice Bran Oil to preserve the crunch and nutrients of your favorite vegetables.",
    time: "15 Mins",
    difficulty: "Easy",
    image: "https://picsum.photos/seed/stirfry/800/600"
  },
  {
    id: "r4",
    title: "Traditional Flaky Samosas (Vanaspati)",
    description: "Achieve the perfect authentic flaky crust on your samosas by using MyChoice Vanaspati in the dough.",
    time: "60 Mins",
    difficulty: "Hard",
    image: "https://picsum.photos/seed/samosas/800/600"
  }
];

const fileContent = `export const posts = ${JSON.stringify(posts, null, 2)};\n\nexport const recipes = ${JSON.stringify(recipes, null, 2)};\n`;

fs.writeFileSync('src/lib/data.js', fileContent);
console.log('Successfully generated 50 blogs in src/lib/data.js');
