import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Special() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSpecialProducts();
  }, []);

  const fetchSpecialProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products/special"
      );
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching special products:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-10">
      <h1 className="text-5xl font-bold text-pink-500 mb-8 text-center">
        Special Zone ✨
      </h1>

      {loading ? (
        <p className="text-center text-gray-400 text-lg">
          Loading special products...
        </p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">
          No special products available 😢
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((item) => (
            <div
              key={item._id}
              className="bg-[#14050c] border border-pink-600/30 rounded-xl p-4 hover:scale-105 transition"
            >
              <img
                src={`http://localhost:5000${item.images?.[0]}`}
                alt={item.name}
                className="h-48 w-full object-cover rounded-lg"
              />

              <h2 className="text-xl font-bold mt-3 text-pink-400">
                {item.name}
              </h2>

              <p className="text-gray-300 text-sm line-clamp-2">
                {item.description}
              </p>

              <div className="flex justify-between items-center mt-3">
                <span className="text-pink-500 font-semibold">
                  ₹{item.price}
                </span>
                <span className="text-xs text-gray-400">
                  {item.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
