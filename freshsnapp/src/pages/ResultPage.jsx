// ResultPage.jsx

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Destructure result data passed from processing page
  const {
    freshnessScore,
    color,
    texture,
    moldDecay,
    shelfLifeEstimate,
    usageTips,
    storageTips,
    originalFile,
  } = location.state || {};

  // If no data, redirect back to upload page
  React.useEffect(() => {
    if (!location.state) {
      navigate("/app");
    }
  }, [location.state, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-green-600">FreshSnap</div>
        <button
          onClick={() => navigate("/app")}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Analyze Another Item
        </button>
      </header>

      <main className="flex-grow max-w-4xl mx-auto p-8 flex flex-col md:flex-row gap-10 bg-white rounded-lg shadow-lg mt-8">
        {/* Left: Uploaded Image */}
        <div className="flex-1">
          {originalFile ? (
            <img
              src={URL.createObjectURL(originalFile)}
              alt="Uploaded produce"
              className="w-full max-h-96 object-contain rounded-lg shadow"
            />
          ) : (
            <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
              No image available
            </div>
          )}
        </div>

        {/* Right: Analysis Details */}
        <div className="flex-1 flex flex-col justify-start space-y-6">
          {/* Freshness Score */}
          <div>
            <h2 className="text-5xl font-extrabold text-green-600">{freshnessScore}%</h2>
            <p className="text-xl font-semibold text-gray-700 mt-1">Freshness Score</p>
          </div>

          {/* Color, Texture, Mold/Decay */}
          <div className="space-y-2">
            <p><strong>Color:</strong> {color}</p>
            <p><strong>Texture:</strong> {texture}</p>
            <p><strong>Mold / Decay:</strong> {moldDecay}</p>
          </div>

          {/* Recommendations */}
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h3 className="text-lg font-semibold mb-2">Recommendations</h3>
            <p><strong>Estimated Shelf Life:</strong> {shelfLifeEstimate}</p>
            <p><strong>Usage Tips:</strong> {usageTips}</p>
            <p><strong>Storage Tips:</strong> {storageTips}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
