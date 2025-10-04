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

type ProductProps = {
  product: {
    name: string;
    productImage?: string;
    company?: { name: string; logoUrl?: string };
    owner?: { name: string };
    features?: string[];
    totalRatings?: number;
    positiveRatings?: number;
    negativeRatings?: number;
    neutralRatings?: number;
    percentagePositive?: number;
    percentageNegative?: number;
    percentageNeutral?: number;
  };
};

const ProductCard: React.FC<ProductProps> = () => {
  const  product= {
    percentagePositive :0,
    percentageNegative : 0,
    percentageNeutral : 0,
    productImage:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name:"product x",
    company:{
      name:"x",
    },
    features:["very good","nice feature"],
    totalRatings: 400,
    positiveRatings: 200,
    negativeRatings:200 ,
    neutralRatings:0
  } 

  // Dummy image URL
  const dummyImageUrl =
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; // Example: Apple MacBook Pro

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group w-full max-w-md mx-auto"
    >
      <div className="flex flex-col h-full rounded-2xl overflow-hidden bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-800 shadow-lg dark:shadow-2xl dark:shadow-cyan-500/10 transition-all duration-300">
        {/* Image with Gradient Overlay */}
        <div className="relative">
          {product.productImage ? (
            <img
              src={product.productImage}
              alt={product.name}
              className="w-full h-72 object-cover"
            />
          ) : (
            <img
              src={dummyImageUrl} // Using dummy image if product.productImage is not provided
              alt={product.name || "Product Image"}
              className="w-full h-72 object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <div className="flex items-center gap-3">
              {/* Company Logo Placeholder */}
              <div className="w-10 h-10 bg-gray-700/50 rounded-lg flex items-center justify-center border border-gray-600">
                <Building className="w-5 h-5 text-gray-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-50">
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
                    className="px-3 py-1.5 text-xs font-semibold rounded-full bg-slate-200/70 dark:bg-gray-800 text-slate-600 dark:text-slate-300"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Redesigned Ratings Section with Stacked Bar */}
          <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              User Ratings ({product.totalRatings ?? 0} total)
            </h3>
            {/* Stacked Progress Bar */}
            <div className="w-full flex h-2.5 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
              <div
                className="bg-cyan-500"
                style={{ width: `${product.percentagePositive}%` }}
              />
              <div
                className="bg-red-500"
                style={{ width: `${product.percentageNegative}%` }}
              />
              <div
                className="bg-amber-500"
                style={{ width: `${product.percentageNeutral}%` }}
              />
            </div>
            {/* Legend for the Bar */}
            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <ThumbsUp className="w-3.5 h-3.5 text-cyan-500" />
                <span>Positive ({product.percentagePositive}%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ThumbsDown className="w-3.5 h-3.5 text-red-500" />
                <span>Negative ({product.percentageNegative}%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MinusCircle className="w-3.5 h-3.5 text-amber-500" />
                <span>Neutral ({product.percentageNeutral}%)</span>
              </div>
            </div>
          </section>

          <div className="pt-4 flex-grow flex items-end">
            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-600 transition-all duration-200">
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