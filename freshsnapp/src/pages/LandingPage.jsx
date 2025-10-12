import React, { useState, useRef, useEffect } from 'react';
import rect_logo from '/src/assets/rect_logo.jpg';

// Helper component for icons to avoid repeating SVG code
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d={path} />
  </svg>
);

// This component is now used for FAQs
const FaqCard = ({ iconPath, title, children }) => (
  <div className="bg-slate-800/60 p-6 rounded-xl border border-slate-700 shadow-lg hover:bg-slate-700/50 transition-colors duration-300 text-left">
    <div className="flex items-center justify-center w-12 h-12 bg-green-500/10 rounded-lg border border-green-500/20 mb-4">
       <Icon path={iconPath} className="w-6 h-6 text-green-400" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400">{children}</p>
  </div>
);


// Component to display the prediction result
const PredictionResult = ({ result, file, onReset }) => {
    const [previewUrl, setPreviewUrl] = useState(null);

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url); // Clean up memory
        }
    }, [file]);

    const getScoreColor = (score) => {
        if (score >= 0.75) return 'text-green-400';
        if (score >= 0.4) return 'text-yellow-400';
        return 'text-red-400';
    };
    
    const getBgColor = (score) => {
        if (score >= 0.75) return 'bg-green-500/10 border-green-500/20';
        if (score >= 0.4) return 'bg-yellow-500/10 border-yellow-500/20';
        return 'bg-red-500/10 border-red-500/20';
    }
    
    const getPredictionColor = (predictedClass) => {
        const lowerCaseClass = predictedClass?.toLowerCase() || '';
        if (lowerCaseClass.includes('fresh')) {
          return 'text-green-400';
        }
        if (lowerCaseClass.includes('medium')) {
          return 'text-yellow-400';
        }
        return 'text-red-400';
    };

    return (
        <div className="w-full max-w-2xl mx-auto mt-10 text-center">
            <div className={`bg-slate-800/50 rounded-2xl shadow-2xl p-8 border ${getBgColor(result.confidence_score)}`}>
                <h2 className="text-3xl font-bold text-white mb-4">Analysis Complete</h2>
                {previewUrl && (
                    <img src={previewUrl} alt="Upload preview" className="mx-auto rounded-lg max-h-64 shadow-lg mb-6" />
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                        <p className="text-sm text-slate-400 mb-1">Predicted Freshness</p>
                        <p className={`text-2xl font-bold ${getPredictionColor(result.predicted_class)}`}>
                            {result.predicted_class}
                        </p>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                        <p className="text-sm text-slate-400 mb-1">Confidence Score</p>
                        <p className={`text-2xl font-bold ${getScoreColor(result.confidence_score)}`}>
                            {(result.confidence_score * 100).toFixed(2)}%
                        </p>
                    </div>
                </div>
                <p className="text-white font-bold text-center pt-4 mt-4">{result.message}</p>
            </div>
            <button
              onClick={onReset}
              className="mt-8 bg-green-500 text-white font-bold px-8 py-4 rounded-lg hover:bg-green-600 transition-colors shadow-md"
            >
               Analyze Another Item
            </button>
        </div>
    );
};


// Main App Component
export default function LandingPage() {
  const [uploadError, setUploadError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  async function onFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Based on your backend, only images are supported for now.
    const allowedTypes = ["image/jpeg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
      setUploadError("Unsupported file type. Please upload a JPG or PNG image.");
      return;
    }
    
    setUploadError("");
    setPredictionResult(null);
    setIsLoading(true);
    setSelectedFile(file);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Make sure your FastAPI server is running on localhost:8000
      const response = await fetch("http://localhost:8000/predict/", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        setUploadError(errorData.detail || "An unknown error occurred during analysis.");
      } else {
        const result = await response.json();
        setPredictionResult(result);
      }
    } catch (err) {
      console.error("API call failed:", err);
      const corsError = "Failed to fetch. This is likely a CORS issue. Please ensure your backend server's CORS policy allows requests from this origin. Check the browser console (F12) for more details.";
      const networkError = "Network Error: Could not connect to the prediction server. Please ensure it's running on http://localhost:8000.";
      setUploadError(err.message.includes("Failed to fetch") ? corsError : networkError);
    } finally {
      setIsLoading(false);
    }
  }

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation(); // Necessary to allow drop
  };
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      fileInputRef.current.files = e.dataTransfer.files;
      onFileChange({ target: fileInputRef.current });
      e.dataTransfer.clearData();
    }
  };

  const resetState = () => {
    setPredictionResult(null);
    setSelectedFile(null);
    setUploadError("");
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }


  return (
    <div className="min-h-screen bg-[#0D1117] text-slate-200 font-sans">
      {/* Background Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-900/50 via-[#0D1117] to-blue-900/50 opacity-30 z-0"></div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <header className="flex justify-between items-center py-6">
          <div className="flex items-center gap-3">
            <img src={rect_logo} alt="Freshsnapp Logo" className="h-10 w-auto" />
          </div>
          <nav className="hidden md:flex items-center gap-6 text-slate-300">
            <a href="#how-it-works" className="hover:text-green-400 transition-colors">How It Works</a>
            <a href="#contact" className="hover:text-green-400 transition-colors">Contact</a>
            <a href="#faq" className="hover:text-green-400 transition-colors">FAQs</a>
          </nav>
        </header>

        {/* Hero Section */}
        <main className="py-20 lg:py-24 text-center">
             <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
                    Freshness in a <span className="text-green-400">Flash</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-400 mb-8">
                    Upload a photo or video to instantly check the freshness of your fruits, vegetables, and meats with our AI-powered analysis.
                </p>
            </div>

            {predictionResult ? (
                <PredictionResult result={predictionResult} file={selectedFile} onReset={resetState} />
            ) : (
                <>
                {/* Uploader */}
                <div className="w-full max-w-2xl mx-auto mt-10">
                   <div
                    className={`bg-slate-800/50 rounded-2xl shadow-2xl p-6 border-2 border-dashed transition-all duration-300 ${
                      isDragging ? 'border-green-400 scale-105 shadow-green-500/20' : 'border-slate-700'
                    }`}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                  >
                   { isLoading ? (
                     <div className="flex flex-col items-center justify-center text-center p-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mb-4"></div>
                        <p className="text-green-400 font-bold text-lg mb-1">Analyzing Image...</p>
                        <p className="text-slate-400 text-sm">Please wait a moment.</p>
                     </div>
                   ) : (
                    <div
                      className="flex flex-col items-center justify-center text-center p-8 cursor-pointer"
                      onClick={() => !isLoading && fileInputRef.current.click()}
                      role="button"
                      tabIndex={0}
                    >
                      <input
                        type="file"
                        accept="image/jpeg,image/png"
                        ref={fileInputRef}
                        className="hidden"
                        onChange={onFileChange}
                        disabled={isLoading}
                      />
                      <Icon path="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" className="w-12 h-12 text-slate-500 mb-4" />
                      <p className="text-green-400 font-bold text-lg mb-1">
                        Drag & Drop or <span className="underline">Browse Files</span>
                      </p>
                      <p className="text-slate-400 text-sm">
                        Supported formats: JPG, PNG
                      </p>
                    </div>
                   )}
                  </div>
                  {uploadError && (
                    <div className="text-red-400 mt-3 text-center font-semibold bg-red-900/50 py-2 px-4 rounded-lg">
                      {uploadError}
                    </div>
                  )}
                </div>
                 <div className="flex justify-center gap-4 mt-8">
                    <button
                      onClick={() => alert("Live camera capture coming soon!")}
                      disabled={isLoading}
                      className="bg-slate-700/50 text-slate-200 font-bold px-8 py-4 rounded-lg hover:bg-slate-600/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                       Use Camera
                    </button>
                </div>
                </>
            )}
        </main>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Simple Steps to Freshness</h2>
            <p className="text-slate-400 mt-2">Get results in three easy steps.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-20 h-20 bg-slate-800 rounded-full border-2 border-slate-700 mb-4 text-green-400 font-bold text-2xl">1</div>
                  <h3 className="text-xl font-semibold text-white mb-2">Upload Your Media</h3>
                  <p className="text-slate-400">Snap a photo or select a video of your produce from your device.</p>
              </div>
              <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-20 h-20 bg-slate-800 rounded-full border-2 border-slate-700 mb-4 text-green-400 font-bold text-2xl">2</div>
                  <h3 className="text-xl font-semibold text-white mb-2">AI-Powered Analysis</h3>
                  <p className="text-slate-400">Our smart algorithm analyzes color, texture, and other key indicators.</p>
              </div>
              <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-20 h-20 bg-slate-800 rounded-full border-2 border-slate-700 mb-4 text-green-400 font-bold text-2xl">3</div>
                  <h3 className="text-xl font-semibold text-white mb-2">Get Instant Results</h3>
                  <p className="text-slate-400">Receive a clear, easy-to-understand freshness report in seconds.</p>
              </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section id="faq" className="py-20">
           <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="text-slate-400 mt-2">Answers to common questions about Freshsnapp.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FaqCard iconPath="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" title="What can I analyze?">
              You can analyze a vast range of fruits, vegetables, and meats. Our AI is trained on thousands of images to provide accurate results.
            </FaqCard>
            <FaqCard iconPath="M12 8V4m0 16v-4m8-8h-4m-8 0H4m12 4l-3 3-3-3m6 8l-3-3-3 3" title="How accurate is it?">
              Freshsnapp provides reliable freshness scores, powered by a state-of-the-art computer vision model for high accuracy.
            </FaqCard>
             <FaqCard iconPath="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" title="How long does it take?">
              No more waiting. You'll get your analysis in seconds, right when you need it.
            </FaqCard>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="text-center py-10 border-t border-slate-800">
          <p className="text-slate-500">&copy; {new Date().getFullYear()} Freshsnapp. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
}

