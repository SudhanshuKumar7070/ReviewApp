"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  ThumbsUp,
  ThumbsDown,
  MinusCircle,
  ArrowRight,
  Building,
} from "lucide-react";

// The props structure from your original component, with an added optional `productImage`
type ProductProps = {
  product: {
    name: string;
    productImage?: string; // Added for the new design
    company?: { name: string; logoUrl?: string };
    owner?: { name: string };
    features?: string[];
    totalRatings?: number;
    percentagePositive?: number;
    percentageNegative?: number;
    percentageNeutral?: number;
  };
};

// A fallback image in case one isn't provided in the props
const FALLBACK_IMAGE_URL =
  "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const ProductCard: React.FC<ProductProps> = ({ product }) => {
  if (!product) {
    return null; // Or a loading skeleton
  }

  // Set default values for ratings to prevent errors if they are undefined
  const percentagePositive = product.percentagePositive ?? 0;
  const percentageNegative = product.percentageNegative ?? 0;
  const percentageNeutral = product.percentageNeutral ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group w-full max-w-md mx-auto"
    >
      <div className="flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-shadow duration-300">
        {/* Image Section with Gradient Overlay */}
        <div className="relative">
          <img
            src={product.productImage || FALLBACK_IMAGE_URL}
            alt={product.name}
            className="w-full h-56 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black/30 rounded-lg flex items-center justify-center border border-slate-500">
                {/* You could use product.company.logoUrl here if available */}
                <Building className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {product.name}
                </h2>
                <p className="text-sm text-slate-300 font-medium">
                  {product.company?.name || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 flex flex-col flex-grow space-y-6">
          {/* Key Features */}
          {product.features && product.features.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Key Features
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Redesigned Ratings Section */}
          <section className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              User Ratings ({product.totalRatings ?? 0} total)
            </h3>
            {/* Stacked Progress Bar */}
            <div className="w-full flex h-2 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700">
              <div
                className="bg-emerald-500 transition-all duration-500"
                style={{ width: `${percentagePositive}%` }}
                title={`Positive: ${percentagePositive}%`}
              />
              <div
                className="bg-red-500 transition-all duration-500"
                style={{ width: `${percentageNegative}%` }}
                title={`Negative: ${percentageNegative}%`}
              />
              <div
                className="bg-amber-500 transition-all duration-500"
                style={{ width: `${percentageNeutral}%` }}
                title={`Neutral: ${percentageNeutral}%`}
              />
            </div>
            {/* Legend for the Bar */}
            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <ThumbsUp className="w-3.5 h-3.5 text-emerald-500" />
                <span>Positive</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ThumbsDown className="w-3.5 h-3.5 text-red-500" />
                <span>Negative</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MinusCircle className="w-3.5 h-3.5 text-amber-500" />
                <span>Neutral</span>
              </div>
            </div>
          </section>

          {/* Call to Action Button */}
          <div className="pt-4 flex-grow flex items-end">
            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-slate-800 dark:bg-slate-200 px-4 py-3 text-sm font-bold text-white dark:text-slate-900 shadow-lg hover:bg-slate-700 dark:hover:bg-white transition-all duration-200">
              View Details
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;