import React from "react";
import Image from "next/image";
const steps = [
  "step1.png",
  "step2.png",
  "step3.png",
  "step4.png",
  "step5.png",
  "step6.png",
  "step7.png",
  "step8.jpeg",
  "step9.jpeg",
];

export default function About() {
  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-5xl font-bold text-center mb-6">
        About TrueTree
      </h1>

      <p className="text-center text-gray-600 mb-12">
        Premium Herbal Wax for Smooth & Beautiful Skin
      </p>
      <h2 className="text-3xl font-bold mt-12 text-center">
      Our Story
     </h2>
     <p className="mt-6 text-lg text-gray-700 leading-8 text-center max-w-4xl mx-auto">
  TrueTree is dedicated to providing premium herbal waxing products that
  deliver a smooth, painless and salon-quality experience at home.
  Our products are made with carefully selected natural ingredients to
  ensure gentle care for every skin type.
   </p>
   <h2 className="text-3xl font-bold mt-16 text-center">
  Why Choose TrueTree?
</h2>


<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-w-5xl mx-auto">

<div className="p-6 border rounded-xl shadow">
<h3 className="font-bold">✨ Smooth Skin</h3>
<p>Leaves your skin silky smooth for weeks.</p>
</div>

<div className="p-6 border rounded-xl shadow">
<h3 className="font-bold">🌿 Herbal Formula</h3>
<p>Prepared using natural herbal ingredients.</p>
</div>

<div className="p-6 border rounded-xl shadow">
<h3 className="font-bold">💚 Gentle on Skin</h3>
<p>Suitable for most skin types.</p>
</div>

<div className="p-6 border rounded-xl shadow">
<h3 className="font-bold">🏠 Easy At Home</h3>
<p>No salon appointment required.</p>
</div>

</div>
<h2 className="text-3xl font-bold text-center mt-16">
  Benefits of TrueTree Wax
</h2>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-w-5xl mx-auto">

<div className="p-6 border rounded-xl shadow">
<h3 className="font-bold">✨ Smooth Skin</h3>
<p>Leaves your skin silky smooth for weeks.</p>
</div>

<div className="p-6 border rounded-xl shadow">
<h3 className="font-bold">🌿 Herbal Formula</h3>
<p>Prepared using natural herbal ingredients.</p>
</div>

<div className="p-6 border rounded-xl shadow">
<h3 className="font-bold">💚 Gentle on Skin</h3>
<p>Suitable for most skin types.</p>
</div>

<div className="p-6 border rounded-xl shadow">
<h3 className="font-bold">🏠 Easy At Home</h3>
<p>No salon appointment required.</p>
</div>

</div>
<h2 className="text-3xl font-bold text-center mt-16">
Ingredients
</h2>

<ul className="mt-8 max-w-md mx-auto text-lg space-y-3">

<li>🌿 Aloe Vera</li>

<li>🍏 Green Apple Extract</li>

<li>🌾 Rice Flour</li>

<li>🪨 Multani Mitti</li>

<li>🌳 Sandalwood</li>

<li>🍫 Chocolate Extract</li>

</ul>
<h2 className="text-3xl font-bold text-center mt-16">
Frequently Asked Questions
</h2>

<div className="max-w-4xl mx-auto mt-8 space-y-6">

<div className="border rounded-xl p-5">
<h3 className="font-bold">
Is TrueTree safe for sensitive skin?
</h3>

<p>
Yes. Our herbal formulation is designed to be gentle on most skin types.
</p>
</div>

<div className="border rounded-xl p-5">
<h3 className="font-bold">
Can men use this product?
</h3>

<p>
Yes. TrueTree products are suitable for both men and women.
</p>
</div>

<div className="border rounded-xl p-5">
<h3 className="font-bold">
How long do results last?
</h3>

<p>
Typically 2 to 4 weeks depending on hair growth.
</p>
</div>

</div>
<div className="text-center mt-20 mb-16">

<h2 className="text-3xl font-bold">
Contact Us
</h2>

<p className="mt-4">
📧 truetreeherbal@gmail.com
</p>

<p>
🌐 www.truetreeherbal.in
</p>

<p>
🇮🇳 Made with ❤️ in India
</p>

</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 max-w-5xl mx-auto">
<div className="p-6 shadow-lg rounded-xl">
<h3 className="font-bold text-xl">
Natural Ingredients
</h3>
<p>
Made using skin-friendly herbal ingredients.
</p>
</div>

<div className="p-6 shadow-lg rounded-xl">
<h3 className="font-bold text-xl">
Salon Quality
</h3>
<p>
Professional waxing results from the comfort of your home.
</p>
</div>

<div className="p-6 shadow-lg rounded-xl">
<h3 className="font-bold text-xl">
Easy To Use
</h3>
<p>
Simple 3-step application suitable for beginners.
</p>
</div>

<div className="p-6 shadow-lg rounded-xl">
<h3 className="font-bold text-xl">
Suitable For All Skin Types
</h3>
<p>
Designed for men and women with normal or sensitive skin.
</p>
</div>

</div>
      <h2 className="text-3xl font-bold text-center mt-16 mb-8">
        How To Use
      </h2>
      <div className="mt-12">

  <div className="space-y-10 mt-8">
  {steps.map((img, index) => (
    <div key={index} className="text-center">
      <h3 className="text-2xl font-bold mb-4">
        Step {index + 1}
      </h3>

      <Image
        src={`/images/howto/${img}`}
        alt={`Step ${index + 1}`}
        width={700}
        height={700}
        className="rounded-xl shadow-xl mx-auto"
      />
    </div>
  ))}
</div>

</div>

    </div>
  );
}
