import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    productImage: {
      type: String, // Store image URL or path via cloudinary or other cloud services
      default: "",
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "companies",
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    features: {
      type: [String],
      default: [],
    },
    totalRatings: {
      type: Number,
      default: 0,
    },
    positiveRatings: {
      type: Number,
      default: 0,
    },
    negativeRatings: {
      type: Number,
      default: 0,
    },
    neutralRatings: {
      type: Number,
      default: 0,
    },
    percentagePositive: {
      type: Number,
      default: 0,
    },
    percentageNegative: {
      type: Number,
      default: 0,
    },
    percentageNeutral: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Product = mongoose.model("products", productSchema);
