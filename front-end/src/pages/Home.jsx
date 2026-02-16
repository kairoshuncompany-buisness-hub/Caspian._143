import React from "react";

// Default placeholder background image
const heroBg =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80";

const Home = () => {
  return (
    <div className="font-sans">

      {/* Hero Section with Background Image */}
      <section
        className="relative bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center text-center min-h-screen px-6 text-white"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="bg-black/40 w-full h-full absolute top-0 left-0 z-10"></div> {/* Overlay */}

        <div className="relative z-20 flex flex-col items-center justify-center text-center">
          <p className="text-pink-200 mb-2 text-lg md:text-xl">✨ Premium Gifting Experience ✨</p>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Where Love Becomes <span className="text-pink-500">Tangible.</span>
          </h1>
          <p className="text-lg md:text-2xl max-w-2xl mb-8 drop-shadow-md">
            Turn your feelings into unforgettable experiences.
          </p>
          <div className="flex gap-6">
            <button className="bg-pink-500 text-white font-bold px-6 py-3 rounded-full hover:scale-105 transition transform shadow-lg">
              Create a Surprise
            </button>
            <button className="bg-white text-pink-600 font-bold px-6 py-3 rounded-full hover:scale-105 transition transform shadow-lg">
              Explore Gifts
            </button>
          </div>
        </div>

        {/* Decorative Floating Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-20">
          <span className="animate-bounce-slow absolute top-10 left-1/4 text-pink-200 text-6xl">💛</span>
          <span className="animate-bounce-slow absolute top-32 left-3/4 text-pink-300 text-7xl">💌</span>
          <span className="animate-bounce-slow absolute top-1/2 left-1/2 text-pink-300 text-5xl">🌹</span>
          <span className="animate-bounce-slow absolute top-64 left-1/3 text-pink-200 text-6xl">💖</span>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 text-center bg-white text-gray-900">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Why Choose Us 💖
        </h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="bg-pink-50 shadow-xl rounded-2xl p-8 hover:scale-105 transition transform">
            <span className="text-3xl mb-3 block">✨</span>
            <h3 className="text-xl font-semibold mb-3">AI-Powered Personalization</h3>
            <p>Create gifts that feel deeply personal with AI suggestions.</p>
          </div>
          <div className="bg-pink-50 shadow-xl rounded-2xl p-8 hover:scale-105 transition transform">
            <span className="text-3xl mb-3 block">💖</span>
            <h3 className="text-xl font-semibold mb-3">Psychology-Engineered Design</h3>
            <p>Designs made to evoke emotions and lasting impressions.</p>
          </div>
          <div className="bg-pink-50 shadow-xl rounded-2xl p-8 hover:scale-105 transition transform">
            <span className="text-3xl mb-3 block">🎁</span>
            <h3 className="text-xl font-semibold mb-3">Premium Handcrafted Quality</h3>
            <p>Every gift is crafted with love and attention to detail.</p>
          </div>
          <div className="bg-pink-50 shadow-xl rounded-2xl p-8 hover:scale-105 transition transform">
            <span className="text-3xl mb-3 block">⏱️</span>
            <h3 className="text-xl font-semibold mb-3">24-Hour Digital Delivery</h3>
            <p>Get your personalized gifts instantly with fast delivery.</p>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="bg-pink-500 text-white py-20 text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg">
          Start Your Romantic Journey ❤️
        </h2>
        <p className="text-lg md:text-xl mb-8 drop-shadow-md">
          Choose a product, personalize it, and make your loved one feel truly special.
        </p>
        <button className="bg-white text-pink-500 px-8 py-4 rounded-full font-bold hover:scale-105 transition transform shadow-lg">
          Get Started
        </button>
      </section>

    </div>
  );
};

export default Home;
