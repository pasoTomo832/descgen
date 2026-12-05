export interface Template {
  category: string;
  tone: "formal" | "casual";
  template: string;
  keywords: string[];
}

export const templates: Template[] = [
  {
    category: "clothing",
    tone: "formal",
    template: "Elevate your wardrobe with this exquisite {productName}. Crafted from premium {material}, it features {feature1} and {feature2}. The {adjective} design offers both sophistication and comfort, making it perfect for {occasion}. A must-have addition to your collection.",
    keywords: ["elegant", "premium", "versatile", "timeless", "sophisticated"]
  },
  {
    category: "clothing",
    tone: "casual",
    template: "Meet your new favorite {productName}! Made with {material} and featuring {feature1}, this {adjective} piece is perfect for {occasion}. Whether you are {activity1} or {activity2}, you will love how it feels and looks.",
    keywords: ["comfy", "stylish", "everyday", "trendy", "soft"]
  },
  {
    category: "electronics",
    tone: "formal",
    template: "Experience cutting-edge performance with the {productName}. Engineered with {feature1} and {feature2}, this {adjective} device delivers exceptional results for {targetUser}. Designed for reliability and efficiency, it is the ideal choice for {useCase}.",
    keywords: ["advanced", "innovative", "reliable", "high-performance", "smart"]
  },
  {
    category: "electronics",
    tone: "casual",
    template: "Upgrade your setup with the {productName}! Packed with {feature1} and {feature2}, this {adjective} gadget makes {useCase} easier than ever. Perfect for {targetUser} who want quality without the hassle.",
    keywords: ["handy", "powerful", "user-friendly", "compact", "essential"]
  },
  {
    category: "food",
    tone: "formal",
    template: "Indulge in the rich, authentic taste of {productName}. Made with {ingredient1} and {ingredient2}, this {adjective} offering delivers a refined experience for {occasion}. Perfectly crafted for those who appreciate quality and flavor.",
    keywords: ["artisan", "organic", "gourmet", "authentic", "premium"]
  },
  {
    category: "food",
    tone: "casual",
    template: "Treat yourself to {productName}! Made with {ingredient1} and {ingredient2}, this {adjective} treat is perfect for {occasion}. Once you try it, you will be coming back for more.",
    keywords: ["delicious", "fresh", "tasty", "wholesome", "yummy"]
  },
  {
    category: "furniture",
    tone: "formal",
    template: "Transform your living space with the {productName}. Constructed from {material} with {feature1} and {feature2}, this {adjective} piece combines elegance and functionality. Ideal for {room}, it adds a touch of sophistication to any home.",
    keywords: ["elegant", "durable", "modern", "stylish", "functional"]
  },
  {
    category: "furniture",
    tone: "casual",
    template: "Make your {room} complete with the {productName}! Built with {material} and featuring {feature1}, this {adjective} piece is as practical as it is good-looking. Great for {occasion}.",
    keywords: ["cozy", "sturdy", "practical", "beautiful", "comfortable"]
  },
  {
    category: "beauty",
    tone: "formal",
    template: "Reveal your natural radiance with {productName}. Formulated with {ingredient1} and {ingredient2}, this {adjective} formula nourishes and revitalizes your {skinType}. Designed for daily use, it is an essential step in your skincare routine.",
    keywords: ["luxurious", "nourishing", "gentle", "effective", "premium"]
  },
  {
    category: "beauty",
    tone: "casual",
    template: "Get glowing with {productName}! Made with {ingredient1} and {ingredient2}, this {adjective} formula is perfect for {skinType}. Add it to your routine and see the difference.",
    keywords: ["refreshing", "soothing", "lightweight", "amazing", "soft"]
  },
  {
    category: "jewelry",
    tone: "formal",
    template: "Adorn yourself with the timeless elegance of {productName}. Crafted from {material} with {feature1}, this {adjective} piece is perfect for {occasion}. A stunning addition to any jewelry collection.",
    keywords: ["exquisite", "sparkling", "elegant", "refined", "luxurious"]
  },
  {
    category: "jewelry",
    tone: "casual",
    template: "Add some sparkle with {productName}! Made from {material} with {feature1}, this {adjective} piece is perfect for {occasion}. Wear it and shine.",
    keywords: ["shiny", "cute", "chic", "lovely", "trendy"]
  },
  {
    category: "bags",
    tone: "formal",
    template: "Carry your essentials in style with the {productName}. Constructed from {material} with {feature1} and {feature2}, this {adjective} bag is designed for {targetUser}. Perfect for {occasion}, it combines practicality with elegance.",
    keywords: ["spacious", "durable", "elegant", "versatile", "practical"]
  },
  {
    category: "bags",
    tone: "casual",
    template: "Take {productName} everywhere you go! Made from {material} with {feature1}, this {adjective} bag fits all your stuff. Perfect for {occasion}.",
    keywords: ["roomy", "tough", "handy", "cute", "practical"]
  },
  {
    category: "sports",
    tone: "formal",
    template: "Enhance your performance with {productName}. Engineered with {feature1} and {feature2}, this {adjective} equipment is designed for {targetUser}. Achieve your fitness goals with confidence and precision.",
    keywords: ["high-performance", "durable", "advanced", "reliable", "professional"]
  },
  {
    category: "sports",
    tone: "casual",
    template: "Level up your game with {productName}! Featuring {feature1} and {feature2}, this {adjective} gear is perfect for {targetUser}. Get ready to crush your workouts.",
    keywords: ["awesome", "tough", "lightweight", "comfy", "essential"]
  },
  {
    category: "pet",
    tone: "formal",
    template: "Pamper your beloved pet with {productName}. Made with {material} and featuring {feature1}, this {adjective} product ensures comfort and safety for your {petType}. A thoughtful choice for discerning pet owners.",
    keywords: ["safe", "comfortable", "premium", "gentle", "durable"]
  },
  {
    category: "pet",
    tone: "casual",
    template: "Your {petType} will love {productName}! Made with {material} and {feature1}, this {adjective} product keeps them happy. Treat your furry friend today.",
    keywords: ["fun", "cozy", "safe", "adorable", "practical"]
  },
  {
    category: "kitchen",
    tone: "formal",
    template: "Elevate your culinary experience with {productName}. Crafted from {material} with {feature1} and {feature2}, this {adjective} tool is essential for {targetUser}. Designed for precision and durability.",
    keywords: ["professional", "precision", "durable", "elegant", "essential"]
  },
  {
    category: "kitchen",
    tone: "casual",
    template: "Cook like a pro with {productName}! Made from {material} with {feature1}, this {adjective} tool makes cooking fun and easy. Perfect for {targetUser}.",
    keywords: ["handy", "sturdy", "easy-to-use", "great", "practical"]
  },
  {
    category: "stationery",
    tone: "formal",
    template: "Organize your workspace with {productName}. Featuring {feature1} and {feature2}, this {adjective} item is designed for {targetUser}. A perfect blend of functionality and style.",
    keywords: ["efficient", "elegant", "practical", "sleek", "professional"]
  },
  {
    category: "stationery",
    tone: "casual",
    template: "Stay organized with {productName}! With {feature1} and {feature2}, this {adjective} item is perfect for {targetUser}. Work smarter, not harder.",
    keywords: ["cool", "useful", "neat", "handy", "smart"]
  },
  {
    category: "toys",
    tone: "formal",
    template: "Inspire creativity and joy with {productName}. Designed with {feature1} and {feature2}, this {adjective} toy provides hours of engaging entertainment for {targetUser}. Safe, durable, and thoughtfully crafted.",
    keywords: ["educational", "engaging", "safe", "durable", "creative"]
  },
  {
    category: "toys",
    tone: "casual",
    template: "Have a blast with {productName}! With {feature1} and {feature2}, this {adjective} toy is perfect for {targetUser}. Fun that never gets old.",
    keywords: ["fun", "awesome", "cool", "exciting", "addictive"]
  },
  {
    category: "gardening",
    tone: "formal",
    template: "Cultivate your garden with {productName}. Crafted from {material} with {feature1}, this {adjective} tool is designed for {targetUser}. A reliable companion for every gardening enthusiast.",
    keywords: ["durable", "efficient", "reliable", "practical", "sturdy"]
  },
  {
    category: "gardening",
    tone: "casual",
    template: "Grow your dream garden with {productName}! Made from {material} with {feature1}, this {adjective} tool makes gardening a breeze. Perfect for {targetUser}.",
    keywords: ["handy", "tough", "great", "easy", "practical"]
  },
  {
    category: "baby",
    tone: "formal",
    template: "Care for your little one with {productName}. Made with {material} and featuring {feature1}, this {adjective} product ensures comfort and safety. Designed with both parent and child in mind.",
    keywords: ["gentle", "safe", "soft", "reliable", "thoughtful"]
  },
  {
    category: "baby",
    tone: "casual",
    template: "Make parenting easier with {productName}! Made with {material} and {feature1}, this {adjective} product is perfect for your little one. Happy baby, happy parent.",
    keywords: ["soft", "safe", "cute", "practical", "helpful"]
  },
  {
    category: "automotive",
    tone: "formal",
    template: "Enhance your driving experience with {productName}. Engineered with {feature1} and {feature2}, this {adjective} accessory is designed for {targetUser}. Built for performance and longevity.",
    keywords: ["durable", "high-quality", "reliable", "advanced", "premium"]
  },
  {
    category: "automotive",
    tone: "casual",
    template: "Upgrade your ride with {productName}! Featuring {feature1} and {feature2}, this {adjective} accessory is perfect for {targetUser}. Drive in style.",
    keywords: ["cool", "tough", "handy", "awesome", "practical"]
  },
  {
    category: "watches",
    tone: "formal",
    template: "Make every moment count with the {productName}. Featuring {feature1} and crafted from {material}, this {adjective} timepiece is perfect for {occasion}. A timeless accessory for the modern individual.",
    keywords: ["elegant", "precise", "sophisticated", "refined", "luxurious"]
  },
  {
    category: "watches",
    tone: "casual",
    template: "Stay on time and in style with {productName}! With {feature1} and {material}, this {adjective} watch is perfect for {occasion}. Wear it everywhere.",
    keywords: ["stylish", "cool", "practical", "sleek", "trendy"]
  },
  {
    category: "shoes",
    tone: "formal",
    template: "Step forward in confidence with {productName}. Crafted from {material} with {feature1} and {feature2}, these {adjective} shoes are designed for {occasion}. Where style meets comfort.",
    keywords: ["elegant", "comfortable", "durable", "refined", "versatile"]
  },
  {
    category: "shoes",
    tone: "casual",
    template: "Walk in comfort with {productName}! Made from {material} with {feature1}, these {adjective} shoes are perfect for {occasion}. Your feet will thank you.",
    keywords: ["comfy", "stylish", "tough", "light", "trendy"]
  },
  {
    category: "phone",
    tone: "formal",
    template: "Protect and enhance your device with {productName}. Engineered with {feature1} and {feature2}, this {adjective} accessory offers superior protection and style for {targetUser}.",
    keywords: ["protective", "sleek", "durable", "premium", "reliable"]
  },
  {
    category: "phone",
    tone: "casual",
    template: "Keep your phone safe and stylish with {productName}! With {feature1} and {feature2}, this {adjective} accessory is perfect for {targetUser}. No more cracked screens.",
    keywords: ["cool", "tough", "handy", "practical", "awesome"]
  },
  {
    category: "supplements",
    tone: "formal",
    template: "Support your wellness journey with {productName}. Formulated with {ingredient1} and {ingredient2}, this {adjective} supplement is designed for {targetUser}. A trusted choice for daily health support.",
    keywords: ["premium", "effective", "natural", "trusted", "quality"]
  },
  {
    category: "supplements",
    tone: "casual",
    template: "Feel your best with {productName}! Made with {ingredient1} and {ingredient2}, this {adjective} supplement is perfect for {targetUser}. Your daily boost.",
    keywords: ["healthy", "natural", "great", "effective", "essential"]
  },
  {
    category: "default",
    tone: "formal",
    template: "Discover the exceptional quality of {productName}. Featuring {feature1} and {feature2}, this {adjective} product is designed for {targetUser}. A reliable choice for {useCase}.",
    keywords: ["quality", "reliable", "versatile", "premium", "essential"]
  },
  {
    category: "default",
    tone: "casual",
    template: "Check out {productName}! With {feature1} and {feature2}, this {adjective} product is perfect for {targetUser}. You will love using it for {useCase}.",
    keywords: ["awesome", "great", "handy", "cool", "practical"]
  }
];

export const categories = [
  { value: "clothing", label: "Clothing / Apparel" },
  { value: "electronics", label: "Electronics" },
  { value: "food", label: "Food / Beverages" },
  { value: "furniture", label: "Furniture / Home" },
  { value: "beauty", label: "Beauty / Skincare" },
  { value: "jewelry", label: "Jewelry / Accessories" },
  { value: "bags", label: "Bags / Luggage" },
  { value: "sports", label: "Sports / Fitness" },
  { value: "pet", label: "Pet Supplies" },
  { value: "kitchen", label: "Kitchen / Cooking" },
  { value: "stationery", label: "Stationery / Office" },
  { value: "toys", label: "Toys / Games" },
  { value: "gardening", label: "Gardening" },
  { value: "baby", label: "Baby / Kids" },
  { value: "automotive", label: "Automotive" },
  { value: "watches", label: "Watches" },
  { value: "shoes", label: "Shoes / Footwear" },
  { value: "phone", label: "Phone Accessories" },
  { value: "supplements", label: "Supplements / Health" },
  { value: "default", label: "Other" },
];