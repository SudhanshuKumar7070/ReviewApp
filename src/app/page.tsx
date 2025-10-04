"use client";
import React from 'react'
import Sentiment from 'sentiment';
import ProductCard from '@/components/productCard';
import { useState } from 'react';
function page() {
  const sentiment= new Sentiment();
  const [inputVal,setInputVal]= useState<string>("")
  const[outPut,setOutput]= useState<Number>()

  const findSentimentScore=(review:string)=>{
       const analysedScore = sentiment.analyze(review);
       console.log(analysedScore);
       setOutput(analysedScore?.score);
  }
   const dummyProduct = {
    name: "MacBook Pro 16-inch",
    company: { name: "Apple Inc." },
    features: ["M3 Pro Chip", "Liquid Retina XDR", "FaceTime HD Camera", "MagSafe 3"],
    totalRatings: 1250,
    percentagePositive: 72,
    percentageNegative: 12,
    percentageNeutral: 16,
  };
  return (
    <div>

      <input type="text" placeholder='enter text here' className='w-4xl p-4 text-xl border m-4 rounded-xl' value={inputVal} onChange={(e)=>{
        setInputVal(e.target.value)
      }} />
      <button className='p-4 border text-xl m-4 rounded-xl' onClick={()=>{
        if(inputVal){
           findSentimentScore(inputVal);
        }
       
      }}>CheckSentimentScore</button>
      
      {outPut && <div>
       {
      `${outPut}`
       } </div>}
       <ProductCard product={dummyProduct}/>
    </div>
  )
}

export default page
