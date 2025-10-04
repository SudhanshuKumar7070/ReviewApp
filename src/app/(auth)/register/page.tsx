"use client";
import React from 'react';
import { useState } from 'react';

function Page() {
  const [isCompany, setIsCompany] = useState(false);

  // Common classes for buttons to reduce repetition
  const baseButtonStyles = "rounded-full px-6 py-2 text-center font-semibold text-sm transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500";
  
  // Classes for the active button
  const activeButtonStyles = "bg-indigo-600 text-white shadow-sm";
  
  // Classes for the inactive button
  const inactiveButtonStyles = "bg-white text-slate-700 hover:bg-slate-100";

    const handleCompanyRegister = ()=>{
     console.log("registered as company")
    }
  return (
    // Use a slightly softer background color
    <div className='w-full min-h-screen bg-slate-100 flex flex-col items-center pt-10'>
      
     
      <div className="min-w-2xl mx-auto p-2 border border-slate-200/80 shadow-md rounded-full bg-slate-50/60 flex justify-around items-center sticky top-5 backdrop-blur-lg">
        
        <button 
          onClick={() => setIsCompany(false)} 
          className={`${baseButtonStyles} ${!isCompany ? activeButtonStyles : inactiveButtonStyles}`}
        >
          Individual
        </button>

        <button 
          onClick={() => setIsCompany(true)} 
          className={`${baseButtonStyles} ${isCompany ? activeButtonStyles : inactiveButtonStyles}`}
        >
          Company/Organisation
        </button>
      </div>

      
      {isCompany && (
        <div className='w-full flex justify-center items-center mt-10'> 
          {/* <h1 className='font-serif text-4xl font-bold tracking-tight text-slate-800 text-center my-6'>
            Company model opened
          </h1> */}
         <form onSubmit={handleCompanyRegister}>
       <div>
        
       </div>
        </form> 
        </div>
      )}
    </div>
  );
}

export default Page;