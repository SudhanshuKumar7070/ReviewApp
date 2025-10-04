"use client";

import React, { useState } from 'react';
import { motion } from "framer-motion";
import { UploadCloud, X, Plus, Send } from 'lucide-react';

// Mock data, same as before
const MOCK_COMPANIES = [
  { _id: "651d5c2a1a8a3cda1b9b1e9a", name: "Innovate Inc." },
  { _id: "651d5c2a1a8a3cda1b9b1e9b", name: "Tech Solutions Ltd." },
  { _id: "651d5c2a1a8a3cda1b9b1e9c", name: "Gadgetron" },
];

function AddProductPage() {
  const [productName, setProductName] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [productImage, setProductImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [features, setFeatures] = useState<string[]>([]);
  const [currentFeature, setCurrentFeature] = useState<string>("");

  // Handler for the custom image uploader
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProductImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setProductImage(null);
    setImagePreview(null);
  }

  // Adds feature to the list
  const handleAddFeature = () => {
    if (currentFeature.trim() !== "" && !features.includes(currentFeature.trim())) {
      setFeatures([...features, currentFeature.trim()]);
      setCurrentFeature("");
    }
  };
  
  // Allows adding features by pressing Enter
  const handleFeatureKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddFeature();
    }
  };

  // Removes a feature
  const handleRemoveFeature = (indexToRemove: number) => {
    setFeatures(features.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Submitting Product:", {
      name: productName,
      imageFile: productImage,
      companyId: company,
      features: features,
    });
    // Add API submission logic here
  };

  return (
    <motion.div
      className='min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-4 sm:p-6 lg:p-8'
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className='font-bold tracking-tight text-3xl sm:text-4xl'>Add a New Product</h1>
          <p className="mt-2 text-slate-500">Fill out the details below to add a new product to the catalog.</p>
        </header>

        <form
          onSubmit={handleSubmit}
          className='bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 shadow-lg rounded-xl p-6 sm:p-8 space-y-8'
        >
          {/* Section 1: Product Name and Company in a grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              id="productName"
              label="Product Name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder='e.g., "Aura Wireless Headphones"'
              required
            />
            <div>
              <label htmlFor="company" className="block text-sm font-semibold mb-2">Company</label>
              <select
                id="company"
                className="input-field"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              >
                <option value="" disabled>Select a company</option>
                {MOCK_COMPANIES.map((comp) => (
                  <option key={comp._id} value={comp._id}>{comp.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Section 2: Image Uploader */}
          <div>
            <label className="block text-sm font-semibold mb-2">Product Image</label>
            {imagePreview ? (
              <div className="relative group w-full h-64 rounded-lg overflow-hidden">
                <img src={imagePreview} alt="Product preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <button
                    type="button"
                    onClick={removeImage}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white font-semibold rounded-md shadow-sm hover:bg-red-700"
                  >
                    <X size={18} /> Remove
                  </button>
                </div>
              </div>
            ) : (
              <label htmlFor="productImage" className="relative block w-full border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-12 text-center cursor-pointer hover:border-indigo-500 transition-colors">
                 <UploadCloud className="mx-auto h-12 w-12 text-slate-400" />
                 <span className="mt-2 block text-sm font-semibold text-slate-500">
                    Click to upload or drag and drop
                 </span>
                 <input id="productImage" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" required />
              </label>
            )}
          </div>

          {/* Section 3: Features */}
          <div>
            <label htmlFor="features" className="block text-sm font-semibold mb-2">Features</label>
            <div className="flex gap-2">
              <InputField
                id="features"
                value={currentFeature}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCurrentFeature(e.target.value)}
                onKeyDown={handleFeatureKeyDown}
                placeholder="Add a feature and press Enter..."
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="flex-shrink-0 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 min-h-[40px]">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2 bg-slate-200 dark:bg-slate-700 text-sm font-medium pl-3 pr-2 py-1 rounded-full"
                >
                  <span>{feature}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(index)}
                    className="text-slate-500 hover:text-red-500 dark:hover:text-red-400 rounded-full"
                    aria-label={`Remove ${feature}`}
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white text-md font-semibold rounded-lg shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
            >
              <Send size={18} />
              Publish Product
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

// Helper component for cleaner code
const InputField = ({ id, label, ...props }) => (
  <div>
    {label && <label htmlFor={id} className="block text-sm font-semibold mb-2">{label}</label>}
    <input id={id} type="text" className="input-field" {...props} />
  </div>
);

// Add this style to your global CSS file (e.g., globals.css)
/*
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .input-field {
    @apply w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:ring-indigo-500 transition-all;
  }
}
*/

export default AddProductPage;