// HeroSection.jsx

import React from "react";

export default function HeroSection({ onUpload }) {
  // Handler for file input change
  function handleFileChange(e) {
    const file = e.target.files[0];
    if (file) onUpload(file);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center p-4">
      <section className="bg-white py-12 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 rounded-xl shadow-lg">
        {/* TextWidget */}
        <div className="flex-1 max-w-xl">
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Freshness Tracking AI
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Upload a photo or video to instantly check freshness of your fruits, vegetables, and meats with our AI-powered analysis.
          </p>
          {/* UploadBox widget */}
          <div
            className="border-2 border-dashed border-green-500 rounded-lg p-6 text-center cursor-pointer hover:bg-green-50 transition"
            onClick={() => document.getElementById("file-upload").click()}
            role="button" tabIndex={0}
            onKeyPress={e => { if(e.key === "Enter") document.getElementById("file-upload").click() }}
            aria-label="Upload image or video"
          >
            <input id="file-upload" type="file" accept="image/*,video/*" className="hidden" onChange={handleFileChange} />
            <p className="text-green-600 font-medium">Drag & drop your image or video here, or click to upload</p>
            <p className="text-sm text-gray-500 mt-2">Supported formats: JPG, PNG, MP4</p>
          </div>
        </div>

        {/* ImageWidget */}
        <div className="flex-1 max-w-lg">
          <img
            src="/assets/freshness-hero.png" /* replace with real asset */
            alt="FreshSnap AI detecting freshness"
            className="rounded-xl shadow-lg w-full object-contain"
          />
        </div>
      </section>
    </div>
  );
}
