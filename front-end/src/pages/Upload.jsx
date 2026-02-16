import { useState } from "react";
import axios from "axios";

const categoriesList = [
  "Celebrations",
  "Love & Romance",
  "Couples",
  "Wedding",
  "Family",
  "Emotional",
  "Surprise",
  "Festivals",
  "Private",
];

export default function Upload() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    duration: "",
    type: "",
    previewLink: "",
  });

  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (cat) => {
    setCategories((prev) =>
      prev.includes(cat)
        ? prev.filter((c) => c !== cat)
        : [...prev, cat]
    );
  };

  /* ===== MULTIPLE IMAGE UPLOAD HANDLER ===== */
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setImages((prev) => {
      const filtered = files.filter(
        (file) =>
          !prev.some(
            (p) => p.name === file.name && p.size === file.size
          )
      );
      return [...prev, ...filtered];
    });

    e.target.value = null;
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();

    Object.keys(form).forEach((key) => data.append(key, form[key]));
    data.append("categories", JSON.stringify(categories));

    images.forEach((img) => data.append("images", img));
    if (video) data.append("video", video);

    try {
      await axios.post("http://localhost:5000/api/products/add", data);
      alert("Product Uploaded Successfully ✅");

      setForm({
        name: "",
        description: "",
        price: "",
        duration: "",
        type: "",
        previewLink: "",
      });
      setCategories([]);
      setImages([]);
      setVideo(null);
    } catch (err) {
      alert("Upload Failed ❌");
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c0207] to-[#1a0610] p-8 text-white">
      <div className="max-w-5xl mx-auto bg-[#14060c]/80 backdrop-blur border border-white/10 p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-center">
          🎁 Upload New Product
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Product Name */}
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            className="w-full bg-black/40 border border-white/10 p-3 rounded-lg"
            required
          />

          {/* Description */}
          <textarea
            name="description"
            placeholder="Brief Description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full bg-black/40 border border-white/10 p-3 rounded-lg"
          />

          {/* Price + Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="number"
              name="price"
              placeholder="₹ Price"
              value={form.price}
              onChange={handleChange}
              className="w-full bg-black/40 border border-white/10 p-3 rounded-lg"
            />

            <input
              type="text"
              name="duration"
              placeholder="Customization Duration"
              value={form.duration}
              onChange={handleChange}
              className="w-full bg-black/40 border border-white/10 p-3 rounded-lg"
            />
          </div>

          {/* Product Type */}
          <select
            name="type"
            value={form.type}
            onChange={(e) => {
              setForm({ ...form, type: e.target.value });
              if (e.target.value !== "digital gifts") setCategories([]);
            }}
            className="w-full bg-black/40 border border-white/10 p-3 rounded-lg"
            required
          >
            <option value="">Select Type</option>
            <option value="digital gifts">Digital Gifts</option>
            <option value="drawings">Drawings</option>
            <option value="physical gifts">Physical Gifts</option>
            <option value="special">Special</option>
          </select>

          {/* Categories */}
          {form.type === "digital gifts" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {categoriesList.map((cat) => (
                <label
                  key={cat}
                  className={`cursor-pointer px-3 py-2 rounded-lg border text-sm text-center ${
                    categories.includes(cat)
                      ? "bg-pink-600 border-pink-500"
                      : "bg-black/40 border-white/10"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={categories.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                  />
                  {cat}
                </label>
              ))}
            </div>
          )}

          {/* Preview Link */}
          <input
            type="url"
            name="previewLink"
            placeholder="Preview Link"
            value={form.previewLink}
            onChange={handleChange}
            className="w-full bg-black/40 border border-white/10 p-3 rounded-lg"
          />

          {/* Image Upload */}
          <div>
            <p className="font-semibold mb-2">Upload Images (Unlimited)</p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
            />

            <div className="flex flex-wrap gap-3 mt-3">
              {images.map((img, i) => (
                <div key={i} className="relative">
                  <img
                    src={URL.createObjectURL(img)}
                    alt="preview"
                    className="w-24 h-24 object-cover rounded-lg border"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute -top-2 -right-2 bg-red-600 w-6 h-6 rounded-full text-xs"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Video Upload */}
          <div>
            <p className="font-semibold mb-2">Upload Video (Optional)</p>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideo(e.target.files[0])}
            />

            {video && (
              <video
                src={URL.createObjectURL(video)}
                controls
                className="w-64 mt-3 rounded-lg border"
              />
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 to-red-600 font-semibold text-lg"
          >
            {loading ? "Uploading..." : "Upload Product 🚀"}
          </button>
        </form>
      </div>
    </div>
  );
}
