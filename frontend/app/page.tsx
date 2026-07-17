"use client";
import Link from "next/link";
import axios from "axios";
import Script from "next/script";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
declare global {
  interface Window {
    Razorpay: any;
  }
}
declare global {
  interface Window {
    Razorpay: any;
  }
}

type AuthMode = "login" | "signup";

interface AuthFormData {
  name: string;
  phone: string;
  email: string;
  password: string;
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: AuthMode;
  formData: AuthFormData;
  setFormData: Dispatch<SetStateAction<AuthFormData>>;
  onSubmit: () => void;
}

function AuthModal({
  isOpen,
  onClose,
  mode,
  formData,
  setFormData,
  onSubmit,
}: AuthModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md mx-4 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {mode === "login" ? "Login to TrueTree" : "Create an Account"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-900"
          >
            Close
          </button>
        </div>
        <div className="space-y-4">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full rounded-2xl border border-gray-300 px-4 py-3"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
            className="w-full rounded-2xl border border-gray-300 px-4 py-3"
          />
          {mode === "signup" && (
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="w-full rounded-2xl border border-gray-300 px-4 py-3"
            />
          )}
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, password: e.target.value }))
            }
            className="w-full rounded-2xl border border-gray-300 px-4 py-3"
          />
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={onClose}
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={onSubmit}
              className="rounded-full bg-[#79c707] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5e9800]"
            >
              {mode === "login" ? "Login" : "Signup"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function HomePage() {

  const [user, setUser] = useState<any>(null);
  const [cart, setCart] = useState<any[]>([]);
  useEffect(() => {
  const savedCart = localStorage.getItem("cart");

  if (savedCart) {
    setCart(JSON.parse(savedCart));
  }
}, []);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const [products, setProducts] = useState<any[]>([]);

  const [showLogin, setShowLogin] = useState(false);

  const [showSignup, setShowSignup] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);
  

/* ================= FETCH PRODUCTS ================= */

useEffect(() => {
  console.log(process.env.NEXT_PUBLIC_API_URL);
  axios
    .get(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)

    .then((res) => {
      setProducts(res.data);
    })

    .catch((err) => {
      console.log(err);
    });
}, []);

/* ================= SAVE CART ================= */

useEffect(() => {
  localStorage.setItem(
    "cart",

    JSON.stringify(cart),
  );
}, [cart]);
useEffect(() => {

  const savedUser =
    localStorage.getItem("user");

  if (savedUser) {

    setUser(
      JSON.parse(savedUser)
    );

  }

}, []);
useEffect(() => {
  const savedCart = localStorage.getItem("cart");

  if (savedCart) {
    setCart(JSON.parse(savedCart));
  }
}, []);

/* ================= ADD TO CART ================= */

  function addToCart(product: any) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      const updatedCart = cart.map((item) => item.id === product.id
        ? {
          ...item,

          quantity: item.quantity + 1,
        }
        : item
      );

      setCart(updatedCart);
    } else {
      setCart([
        ...cart,

        {
          ...product,

          quantity: 1,
        },
      ]);
    }
  }
  useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

/* ================= REMOVE FROM CART ================= */

const removeFromCart = (id: number) => {
  const updatedCart = cart.filter((item) => item.id !== id);

  setCart(updatedCart);
};

/* ================= TOTAL PRICE ================= */
/* ================= TOTAL PRICE ================= */

const totalPrice = cart.reduce(
  (total, item) => total + Number(item.price) * item.quantity,
  0
);

/* ================= SCROLL TO CART ================= */

const scrollToCart = () => {
  const cartSection =
    document.getElementById("cart-section");

  if (cartSection) {
    cartSection.scrollIntoView({
      behavior: "smooth",
    });
  }
};

/* ================= SIGNUP ================= */

const handleSignup = async () => {
  try {

    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/signup`,
      formData
    );

    localStorage.setItem(
      "token",
      response.data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    alert("Signup Successful");

    setShowSignup(false);

  } catch (error) {

    console.log(error);

    alert("Signup Failed");

  }
};

/* ================= LOGIN ================= */

const handleLogin = async () => {

  try {

    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
      {
        email: formData.email,
        password: formData.password
      }
    );

    localStorage.setItem(
      "token",
      response.data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    alert("Login Successful");

    setShowLogin(false);

  } catch (error) {

    console.log(error);

    alert("Login Failed");

  }

};

/* ================= CHECKOUT ================= */

async function handleCheckout() {

  const token =
    localStorage.getItem("token");

  const userString =
    localStorage.getItem("user");

  if (!token || !userString) {

    alert(
      "Please login before checkout"
    );

    setShowLogin(true);

    return;

  }

  const user =
    JSON.parse(userString);

  try {

    const orderResponse =
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/create-order`,
        {
          amount: totalPrice
        }
      );
alert(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID);
    const options = {

      key:
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,

      amount:
        orderResponse.data.amount,

      currency:
        orderResponse.data.currency,

      order_id:
        orderResponse.data.id,

      name: "TrueTree",

      description:
        "Product Purchase",

      handler: async function (
        razorpayResponse: any
      ) {

        try {

          const orderRes =
            await axios.post(

              `${process.env.NEXT_PUBLIC_API_URL}/api/orders/place`,

              {
                amount: totalPrice,
                customer_name:
                  user.name,
                customer_email:
                  user.email,
                phone:
                  user.phone
              },

              {
                headers: {
                  Authorization:
                    `Bearer ${token}`
                }
              }

            );

          const dbOrderId =
            orderRes.data.orderId;

          await axios.post(

            `${process.env.NEXT_PUBLIC_API_URL}/api/orders/payment-success`,

            {
              orderId:
                dbOrderId,

              paymentId:
                razorpayResponse
                  .razorpay_payment_id
            }

          );

          alert(
            `Order #${dbOrderId} placed successfully`
          );

          setCart([]);

          localStorage.removeItem(
            "cart"
          );

        } catch (err) {

          console.log(err);

          alert(
            "Payment recorded but DB update failed"
          );

        }

      }

    };

    const razorpay =
      new window.Razorpay(
        options
      );

    razorpay.open();

  } catch (error) {

    console.log(error);

    alert(
      "Checkout failed"
    );

  }

}

return (
  <>
  <Script
  src="https://checkout.razorpay.com/v1/checkout.js"
/>
    {/* ================= RAZORPAY ================= */}

  

    <main className="bg-[#f5f8ef] text-black overflow-hidden">
      {/* ================= NAVBAR ================= */}

      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
  <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

    {/* LOGO */}
    <div className="flex items-center gap-3">

    </div>
            <img
              src="/logo/logo.png"
              alt="TrueTree"
              className="w-[60px] h-[60px] object-contain"
            />

           <h1 className="text-3xl font-black">
  <span className="text-black">true</span>{" "}
  <span className="text-[#79c707]">tree</span>
</h1>

</div>
{/* MENU */}

<div className="hidden md:flex items-center gap-6 font-semibold">

  <a href="#home">Home</a>

  <a href="#products">Products</a>

  <a href="/about">About</a>

  <a href="#contact">Contact</a>

  <button
    onClick={scrollToCart}
    className="relative"
  >
    🛒

    {cartCount > 0 && (
      <span
        className="
        absolute -top-2 -right-3
        bg-red-500 text-white
        text-xs px-2 rounded-full
      "
      >
        {cartCount}
      </span>
    )}
  </button>

  {user ? (
    <div className="relative group"> 

      <button className="font-bold">

        👤 {user.name}

      </button>

      <div
        className="
        hidden
        group-hover:block
        absolute
        right-0
        top-8
        bg-white
        shadow-xl
        rounded-xl
        p-4
        min-w-[150px]
      "
      >

        <a
          href="/orders"
          className="block mb-3"
        >
          My Orders
        </a>

        <button
          onClick={() => {

            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.removeItem("userId");

            setUser(null);

          }}
          className="text-red-500"
          
        >
          Logout
        </button>
    
      </div>

    </div>

  ) : (

    <>
      <button
        onClick={() => setShowLogin(true)}
        className="border border-black px-4 py-2 rounded-full"
      >
        Login
      </button>

      <button
        onClick={() => setShowSignup(true)}
        className="bg-[#79c707] text-white px-4 py-2 rounded-full"
      >
        Signup
      </button>
    </>

  )}
</div>
      </nav>

      {/* ================= HERO ================= */}

      <section 
      id = "home"
       className="relative min-h-screen overflow-hidden">
        {/* VIDEO */}

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/videos/truetree-promo.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/60"></div>

        {/* CONTENT */}

        <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-6xl md:text-7xl font-black leading-tight">
              Unveil Your <br />
              <span className="text-[#79c707]">True Charm</span>
            </h1>

            <p className="mt-6 text-xl text-gray-200">
              Crafted by TrueTree for smooth, painless and premium hair removal
              experience.
            </p>

            <div className="flex gap-5 mt-10">
              <button className="bg-[#79c707] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#5e9800] transition">
                Explore Products
              </button>

              <button className="border border-white px-8 py-4 rounded-full text-lg font-bold">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}

      <section
       id= "about"
       className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          {/* IMAGE */}

          <div>
            <img
              src="/products/facial-wax.jpg"
              alt="About"
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>

          {/* TEXT */}

          <div>
            <h2 className="text-5xl font-black mb-8">
              About <span className="text-[#79c707]">TrueTree</span>
            </h2>

            <p className="text-lg text-gray-700 leading-8">
              TrueTree creates painless, smooth and skin-friendly premium waxing
              products enriched with natural ingredients.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="bg-[#f5f8ef] p-6 rounded-3xl">
                <h3 className="text-3xl font-black text-[#79c707]">100%</h3>

                <p className="mt-2">Cruelty Free</p>
              </div>

              <div className="bg-[#f5f8ef] p-6 rounded-3xl">
                <h3 className="text-3xl font-black text-[#79c707]">Vegan</h3>

                <p className="mt-2">Natural Formula</p>
              </div>
            
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}

      <section id ="products"
        className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black">
              Featured <span className="text-[#79c707]">Products</span>
            </h2>

            <p className="mt-5 text-gray-600">
              Discover our premium hair removal collection
            </p>
          </div>

          {/* PRODUCT GRID */}

          <div className="grid md:grid-cols-3 gap-10">
            {products.map((product) => (
  <Link
    key={product.id}
    href={`/product/${product.id}`}
    className="block"
  >
    <div className="bg-white rounded-[40px] p-8 shadow-xl hover:scale-105 transition duration-300 cursor-pointer">
                {/* IMAGE */}

                <div className="h-[320px] flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full object-contain"
                  />
                </div>

                {/* NAME */}

                <h3 className="text-3xl font-black mt-8">{product.name}</h3>

                {/* DESCRIPTION */}

                <p className="text-gray-600 mt-4 leading-7">
                  {product.description}
                </p>

                {/* PRICE */}

                <p className="text-2xl font-bold mt-6">₹{product.price}</p>

                {/* BUTTON */}

                <button
            onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product);
              }}
             >
  Add To Cart
</button>
              </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CART ================= */}
      <section id="cart-section" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-10">Shopping Cart</h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty</p>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-[#f5f8ef] p-6 rounded-3xl"
                >
                  <div className="flex items-center gap-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-[100px] h-[100px] object-contain"
                    />

                    <div>
                      <h3 className="text-2xl font-bold">{item.name}</h3>

                      <p>₹{item.price}</p>

                      <p>Quantity: {item.quantity}</p>

                      <p className="font-semibold text-[#79c707]">
                        Subtotal: ₹{Number(item.price) * item.quantity}
                      </p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 text-white px-5 py-2 rounded-full hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}

              {/* TOTAL */}

              <div className="mt-10 text-right">
                <h3 className="text-4xl font-black">Total: ₹{totalPrice}</h3>
               
                <button
  onClick={handleCheckout}
  className="mt-6 bg-[#79c707] text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-[#5e9800] transition"
>
  Proceed To Checkout
</button>
              </div>
            </div>
          )}
          </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer
       id="contact"
      className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-4xl font-black">
              true <span className="text-[#79c707]">tree</span>
            </h2>

            <p className="mt-6 text-gray-400">Unveil Your True Charm</p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Quick Links</h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <a href="#">Home</a>

              <a href="#">Products</a>

              <a href="#">About</a>

              <a href="#">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Products</h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <a href="#">Facial Wax</a>

              <a href="#">Bikini Wax</a>

              <a href="#">Chocolate Wax</a>

              <a href="#">Rose Wax</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Contact</h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <p>Vidisha, Madhya Pradesh</p>

              <p>+91 94799 28199</p>

              <p>truetreeherbal@gmail.com</p>
            </div>
          </div>
        </div>
      </footer>

      <AuthModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        mode="login"
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleLogin}
      />

      <AuthModal
        isOpen={showSignup}
        onClose={() => setShowSignup(false)}
        mode="signup"
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSignup}
      />
    </main>
  </>
);
}

