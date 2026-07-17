import { div } from "framer-motion/client";
import ProductInstructions from "../../components/ProductInstructions";
import Link from "next/link";
 const productDetails: Record<string, {
  name: string;
  image: string;
  price: string;
  description: string;
  shortDescription?: string;
  benefits?: string[];
  ingredients?: string[];
}> = {
  4: {
  name: "Vitamin C Wax",
  image: "/products/vitamin-c.jpg",
  price: "₹279",

  shortDescription:
    "Premium Vitamin C Herbal Wax specially made for brighter, smoother and healthier looking skin.",

  description:
    "TrueTree Vitamin C Wax is enriched with Vitamin C, Orange Peel, Aloe Vera and Multani Mitti. It helps brighten dull skin, remove tan and leaves your skin silky smooth.",

  benefits: [
    "Brightens Skin",
    "Removes Tan",
    "Smooth Finish",
    "Natural Herbal Formula",
    "Gentle On Skin",
    "Easy To Use",
  ],

  ingredients: [
    "Vitamin C",
    "Orange Peel",
    "Aloe Vera",
    "Rice Flour",
    "Multani Mitti",
    "Sandalwood",
  ],
},
  

  5: {
  name: "Rose Wax",
  image: "/products/rose.jpg",
  price: "₹289",

  shortDescription:
    "Premium Rose Herbal Wax specially made for glowing and refreshed skin.",

  description:
    "TrueTree Rose Wax is enriched with Rose Extract and Aloe Vera to soothe the skin while removing unwanted hair gently.",

  benefits: [
    "Soft Skin",
    "Natural Glow",
    "Hydrates Skin",
    "Gentle Formula",
    "Pleasing Fragrance",
    "Easy To Use",
  ],

  ingredients: [
    "Rose Extract",
    "Aloe Vera",
    "Rice Flour",
    "Multani Mitti",
    "Sandalwood",
    "Herbal Oils",
  ],
},

  6: {
    name: "Blueberry Wax",
    image: "/products/blueberry.jpg",
    price: "₹319",
    shortDescription:
      "Premium Blueberry Herbal Wax specially made for glowing and refreshed skin.",
    description:
      "TrueTree Blueberry Wax is enriched with Blueberry Extract and Aloe Vera to soothe the skin while removing unwanted hair gently.",
    benefits: [
      "Soft Skin",
      "Natural Glow",
      "Hydrates Skin",
      "Gentle Formula",
      "Pleasing Fragrance",
      "Easy To Use",
    ],
    ingredients: [
      "Blueberry Extract",
      "Aloe Vera",
      "Rice Flour",
      "Multani Mitti",
      "Sandalwood",
      "Herbal Oils",
    ],
  },

  3: {
    name: "Chocolate Wax",
    image: "/products/chocolate.jpg",
    price: "₹399",
    shortDescription:
      "Premium Chocolate Herbal Wax specially made for glowing and refreshed skin.",
    description:
      "TrueTree Chocolate Wax is enriched with Chocolate Extract and Aloe Vera to soothe the skin while removing unwanted hair gently.",
    benefits: [
      "Soft Skin",
      "Natural Glow",
      "Hydrates Skin",
      "Gentle Formula",
      "Pleasing Fragrance",
      "Easy To Use",
    ],
    ingredients: [
      "Chocolate Extract",
      "Aloe Vera",
      "Rice Flour",
      "Multani Mitti",
      "Sandalwood",
      "Herbal Oils",
    ],
  },
  2:{
    name: "Bikini Wax",
    image: "/products/bikini-wax.jpg",
    price: "₹349",
    shortDescription:
      "Premium Bikini Herbal Wax specially made for sensitive skin.",

    description:
      "Premium Bikini Herbal Wax specially made for sensitive skin. TrueTree Bikini Wax is formulated to be gentle on sensitive areas, enriched with soothing extracts like Aloe Vera.",

  benefits: [
    "Soft Skin",
    "Natural Glow",
    "Hydrates Skin",
    "Gentle Formula",
    "Pleasing Fragrance",
    "Easy To Use",
  ],

  ingredients: [
    "Rose Extract",
    "Aloe Vera",
    "Rice Flour",
    "Multani Mitti",
    "Sandalwood",
    "Herbal Oils",
  ],
  },
  1:{
    name: "Facial Wax",
    image: "/products/facial-wax.jpg",
    price: "₹299",
    shortDescription:
      "Premium Facial Herbal Wax specially made for sensitive skin.",
    description:
      "TrueTree Facial Wax is formulated for sensitive skin, enriched with soothing extracts like Aloe Vera.",
    benefits: [
      "Soft Skin",
      "Natural Glow",
      "Hydrates Skin",
      "Gentle Formula",
      "Pleasing Fragrance",
      "Easy To Use",
    ],
    ingredients: [
      "Rose Extract",
      "Aloe Vera",
      "Rice Flour",
      "Multani Mitti",
      "Sandalwood",
      "Herbal Oils",
    ],
  },
};
type ProductPageProps = {
  params: {
    id: keyof typeof productDetails;
  };
};

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  console.log("Route ID:", id);
console.log("All keys:", Object.keys(productDetails));
  const product = productDetails[id];

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">

      {/* Product Header */}
      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>
         <img
  src={`${process.env.NEXT_PUBLIC_API_URL}${product.image}`}
  alt={product.name}
  className="w-full rounded-3xl shadow-xl"
/>
        </div>

        {/* RIGHT */}
        <div>
          <h1 className="text-5xl font-bold">
  {product.name}
</h1>

          <p className="text-3xl font-bold text-green-700 mt-5">
            {product.price}
          </p>
        <p className="mt-6 text-gray-600 leading-8">
    {product.shortDescription}
</p>

          <button className="mt-8 bg-green-600 text-white px-8 py-4 rounded-full hover:bg-green-700">
            Add To Cart
          </button>
        </div>

      </div>

      {/* Product Description */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold mb-6">
          Product Description
        </h2>

       <p className="text-gray-700 leading-8">
  {product.description}
</p>
      </section>

      {/* Benefits */}
      <section className="mt-16">

        <h2 className="text-3xl font-bold mb-6">
          Benefits
        </h2>
      <ul className="grid md:grid-cols-2 gap-4 text-lg">
  {product.benefits?.map((benefit) => (
    <li key={benefit}>✅ {benefit}</li>
  ))}
</ul>

      </section>

      {/* Ingredients */}
      <section className="mt-16">

        <h2 className="text-3xl font-bold mb-6">
          Ingredients
        </h2>

        
          <div className="grid md:grid-cols-3 gap-4">
  {product.ingredients?.map((ingredient) => (
    <div
      key={ingredient}
      className="p-5 rounded-xl shadow"
    >
      🌿 {ingredient}
    </div>
  ))}
</div>

      </section>
      
    

      {/* Instructions */}
      <ProductInstructions />

    </main>
  );
}
