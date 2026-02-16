const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    price: Number,
    duration: String,

    type: {
      type: String,
      enum: ["digital gifts", "drawings", "physical gifts", "special"],
      required: true
    },

    categories: {
      type: [String],
      enum: [
        "Celebrations",
        "Love & Romance",
        "Couples",
        "Wedding",
        "Family",
        "Emotional",
        "Surprise",
        "Festivals",
        "Private"
      ]
    },

    images: [String],
    video: String,
    previewLink: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
