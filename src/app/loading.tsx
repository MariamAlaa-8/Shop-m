import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center space-y-4">
      
        <div className="relative w-22 h-22 flex items-center justify-center">
       
          <div className="absolute w-22 h-22 border-4 border-black border-t-transparent rounded-full animate-spin"></div>

          
          <div className="absolute w-10 h-10 border-4 border-black border-b-transparent rounded-full animate-[spin_1s_linear_infinite_reverse]"></div>
        </div>

    
        <p className="text-lg font-semibold text-gray-700">
          Loading ...
        </p>
      </div>
    </div>
  );
}