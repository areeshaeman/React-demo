import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[#737373] via-[#737373] to-black p-4">

      <div className="relative w-full max-w-sm p-[1px] rounded-2xl bg-gradient-to-r from-[#A6A6A6] to-[#404040] shadow-2xl">
        
        {/* Card */}
        <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-10 text-center border border-white/10">

          <h2 className="text-3xl font-bold text-white mb-7 tracking-wide">
            Counter App
          </h2>

          <p className="text-7xl font-extrabold text-white drop-shadow-md mb-6 transition-all duration-300">
            {count}
          </p>

          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-6">

            {/* Add */}
            <button
              onClick={() => setCount(count + 1)}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-green-600/80 hover:bg-green-600 shadow-lg hover:scale-110 hover:shadow-green-500/30 transition-all"
            >
              +
            </button>

            {/* Subtract */}
            <button
              onClick={() => setCount(count - 1)}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-red-600/80 hover:bg-red-600 shadow-lg hover:scale-110 hover:shadow-red-500/30 transition-all"
            >
              -
            </button>

            {/* Reset */}
            <button
              onClick={() => setCount(0)}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-gray-600/80 hover:bg-gray-600 shadow-lg hover:scale-110 hover:shadow-gray-400/30 transition-all"
            >
              Reset
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Counter;
