const fs = require('fs');

const dataFile = fs.readFileSync('src/lib/data.js', 'utf8');
const postsPart = dataFile.split('export const recipes =')[0];

const recipeTitles = [
  "Classic Aloo Gobi with Mustard Oil",
  "Crispy Fried Chicken (Sunflower Oil)",
  "Healthy Stir-Fried Veggies (Rice Bran Oil)",
  "Traditional Flaky Samosas (Vanaspati)",
  "Authentic Fish Curry (Kachi Ghani Mustard Oil)",
  "Vegan Chocolate Chip Cookies (Palm Oil)",
  "Spicy Paneer Tikka (Mustard Oil)",
  "Heart-Healthy Pasta Salad (Olive Oil)",
  "Crispy French Fries (Sunflower Oil)",
  "Traditional Mutton Rogan Josh (Mustard Oil)",
  "Soft and Fluffy Pooris (Vanaspati)",
  "Stir-Fried Tofu and Broccoli (Rice Bran Oil)",
  "Crispy Onion Pakodas (Sunflower Oil)",
  "Rich Carrot Halwa (Vanaspati)",
  "Bengali Style Mustard Fish (Mustard Oil)"
];

const generateSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const recipes = recipeTitles.map((title, index) => {
  const i = index + 1;
  const slug = generateSlug(title);
  
  const content = `
    <p>Welcome to another fantastic recipe powered by MyChoice! Making <strong>${title}</strong> at home has never been easier or healthier. When you use the right oil, the flavors elevate completely. We highly recommend using authentic oils from <a href="https://mychoiceproducts.com" target="_blank" class="text-mychoice-green font-bold hover:underline">mychoiceproducts.com</a> to get the best results for your family.</p>
    
    <h3>Ingredients</h3>
    <ul>
      <li>2 tablespoons of MyChoice premium oil (Order from <a href="https://mychoiceproducts.com" target="_blank" class="text-mychoice-green hover:underline">mychoiceproducts.com</a>)</li>
      <li>Fresh vegetables or protein of choice</li>
      <li>A blend of traditional spices</li>
      <li>Salt to taste</li>
    </ul>

    <h3>Preparation Steps</h3>
    <ol>
      <li>Heat the MyChoice oil in a heavy-bottomed pan until it reaches the optimal temperature.</li>
      <li>Add your spices to temper them, releasing their essential oils into our premium cooking medium.</li>
      <li>Add the main ingredients and sauté until cooked through.</li>
      <li>Serve hot and enjoy the incredible, non-greasy texture provided exclusively by MyChoice oils.</li>
    </ol>
    
    <p>For more premium oils and healthy cooking ingredients, always visit <a href="https://mychoiceproducts.com" target="_blank" class="text-mychoice-green font-bold hover:underline">mychoiceproducts.com</a>.</p>
  `;

  return {
    id: `r${i}`,
    slug,
    title,
    description: `Learn how to make the perfect ${title} using our high-quality MyChoice cooking oils for maximum flavor and health.`,
    content,
    time: `${(i % 3 + 1) * 15} Mins`,
    difficulty: i % 3 === 0 ? "Hard" : (i % 2 === 0 ? "Medium" : "Easy"),
    image: `https://picsum.photos/seed/recipeimg${i}/800/600`
  };
});

const newFileContent = postsPart + `export const recipes = ${JSON.stringify(recipes, null, 2)};\n`;

fs.writeFileSync('src/lib/data.js', newFileContent);
console.log('Successfully updated recipes in data.js');
