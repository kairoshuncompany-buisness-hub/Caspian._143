import { useState } from "react";

const categories = ["All", "Digital Gifts", "Drawings", "Physical Gifts"];

const products = [
  {
    id: 1,
    title: "Forever Paper Roses Bouquet",
    desc: "Like our love, these roses will never wilt",
    price: 65,
    oldPrice: 85,
    time: "5-7 days",
    image:
      "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d",
    category: "Physical Gifts",
    discount: "Save 24%",
  },
  {
    id: 2,
    title: "Custom Portrait Drawing",
    desc: "Capture your love in timeless art",
    price: 120,
    oldPrice: 160,
    time: "10-14 days",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    category: "Drawings",
    discount: "Save 25%",
  },
  {
    id: 3,
    title: "Framed Love Letter Collection",
    desc: "Turn your words into wall-worthy art",
    price: 95,
    oldPrice: 130,
    time: "6-9 days",
    image:
      "https://images.unsplash.com/photo-1612198790700-0ff53e8f0c8f",
    category: "Digital Gifts",
    discount: "Save 27%",
  },
];

export default function GiftShop() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c0207] to-[#1a0610] p-6 text-white">
      {/* FILTER */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition ${
              active === cat
                ? "bg-pink-600 text-white"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-b from-[#1c0a13] to-[#12060b] rounded-2xl overflow-hidden shadow-xl hover:scale-[1.02] transition"
          >
            {/* IMAGE */}
            <div className="relative h-[280px] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-pink-600 px-3 py-1 rounded-full text-xs">
                  Customizable
                </span>
                <span className="bg-[#7d1238] px-3 py-1 rounded-full text-xs">
                  {item.discount}
                </span>
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                {item.desc}
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-gray-400 line-through mr-2">
                    ${item.oldPrice}
                  </span>
                  <span className="text-pink-500 text-xl font-bold">
                    ${item.price}
                  </span>
                </div>

                <button className="bg-pink-600 p-3 rounded-full hover:scale-110 transition">
                  🛒
                </button>
              </div>

              <p className="text-xs text-gray-400 mt-3">
                ⏱ {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
