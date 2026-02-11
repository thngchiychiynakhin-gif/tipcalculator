"use client";

import { useState } from "react";

export default function Home() {
  const [bill, setBill] = useState<number>(0);
  const [tipPercent, setTipPercent] = useState<number>(0);
  const [tipTotal, setTipTotal] = useState<number>(0);
  const [billTotal, setBillTotal] = useState<number>(0);

  const calculateTip = () => {
    const tip = (bill * tipPercent) / 100;
    setTipTotal(tip);
    setBillTotal(bill + tip);
  };

  return (
    <div className="min-h-screen bg-gray-200 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-8">
        Tip Calculator
      </h1>

      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-4xl grid grid-cols-2 gap-10">
        {/* Left Section */}
        <div className="space-y-6">
          {/* Bill Input */}
          <div>
            <label className="block text-2xl font-bold mb-2">Bill</label>
            <input
              type="number"
              value={bill}
              onChange={(e) => setBill(Number(e.target.value))}
              className="w-full p-4 text-xl bg-yellow-300 rounded-lg outline-none"
              placeholder="Enter amount"
            />
          </div>

          {/* Tip Buttons */}
          <div>
            <label className="block text-2xl font-bold mb-2">Tip</label>
            <button
              onClick={() => setTipPercent(5)}
              className={`w-40 h-20 text-xl rounded-lg transition 
              ${
                tipPercent === 5
                  ? "bg-blue-500 text-white"
                  : "bg-blue-200"
              }`}
            >
              5%
            </button>
          </div>

          {/* Calculate Button */}
          <button
            onClick={calculateTip}
            className="w-full bg-teal-300 hover:bg-teal-400 text-2xl font-bold py-4 rounded-xl transition"
          >
            Calculate
          </button>
        </div>

        {/* Right Section */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold">Tip Total</h2>
            <div className="bg-pink-200 text-3xl font-bold p-6 rounded-lg mt-2">
              {tipTotal.toFixed(2)}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold">Bill Total</h2>
            <div className="bg-pink-200 text-4xl font-bold p-6 rounded-lg mt-2">
              {billTotal.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
