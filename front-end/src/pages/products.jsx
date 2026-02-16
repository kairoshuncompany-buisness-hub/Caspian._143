

import { useEffect, useState } from "react";
import axios from "axios";

const categories = ["All", "digital gifts", "drawings", "physical gifts", "special"];

export default function GiftShop() {
  const [active, setActive] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
      setLoading(false);
    } catch (error) {
      console.log("Fetch error:", error);
      setLoading(false);
    }
  };

  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.type === active);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c0207] to-[#1a0610] p-6 text-white">

      {/* FILTER */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition ${
              active === cat
                ? "bg-pink-600"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center text-gray-400 text-lg">
          Loading products...
        </div>
      )}

      {/* PRODUCT GRID */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {!loading &&
          filtered.map((item) => (
            <ProductCard key={item._id} item={item} />
          ))}
      </div>

      {/* NO PRODUCTS */}
      {!loading && filtered.length === 0 && (
        <div className="text-center text-gray-400 text-lg mt-10">
          No products found 😔
        </div>
      )}
    </div>
  );
}

/* ================= PRODUCT CARD ================= */

function ProductCard({ item }) {
  const [index, setIndex] = useState(0);
  const total = item.images?.length || 1;

  return (
    <div className="bg-gradient-to-b from-[#1c0a13] to-[#12060b] rounded-2xl overflow-hidden shadow-xl hover:scale-[1.02] transition">

      {/* IMAGE SLIDER */}
      <div className="relative h-[280px] overflow-hidden group">

        <div
          className="flex h-full transition-transform duration-500"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {(item.images?.length ? item.images : [null]).map((img, i) => (
            <img
              key={i}
              src={
                img
                  ? `http://localhost:5000${img}`
                  : "https://via.placeholder.com/400x300?text=No+Image"
              }
              alt={item.name}
              className="w-full h-full object-cover flex-shrink-0"
            />
          ))}
        </div>

        {/* IMAGE COUNT */}
        <span className="absolute top-3 right-3 bg-black/60 text-xs px-2 py-1 rounded-full">
          {index + 1}/{total}
        </span>

        {/* LEFT */}
        {total > 1 && (
          <button
            onClick={() => setIndex((prev) => (prev === 0 ? total - 1 : prev - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 w-9 h-9 rounded-full opacity-0 group-hover:opacity-100 transition"
          >
            ‹
          </button>
        )}

        {/* RIGHT */}
        {total > 1 && (
          <button
            onClick={() => setIndex((prev) => (prev + 1) % total)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 w-9 h-9 rounded-full opacity-0 group-hover:opacity-100 transition"
          >
            ›
          </button>
        )}

        {/* TAGS */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-pink-600 px-3 py-1 rounded-full text-xs capitalize">
            {item.type}
          </span>

          {item.categories?.length > 0 && (
            <span className="bg-[#7d1238] px-3 py-1 rounded-full text-xs">
              {item.categories[0]}
            </span>
          )}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-1">
          {item.name}
        </h3>

        <p className="text-sm text-gray-400 mb-4">
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-pink-500 text-xl font-bold">
            ₹{item.price}
          </span>

          <button className="bg-pink-600 p-3 rounded-full hover:scale-110 transition">
            🛒
          </button>
        </div>

        {/* FORCE 1 DAY */}
        <p className="text-xs text-gray-400 mt-3">
          ⏱ 1 Day
        </p>
      </div>
    </div>
  );
}
