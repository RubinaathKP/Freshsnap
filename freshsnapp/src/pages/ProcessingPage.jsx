import React, { useState, useEffect } from 'react';

// --- MOCK DATA ---
// This mock data is used to allow the component to render without a real data source.
const mockFile = new Blob([''], { type: 'image/png' });
mockFile.name = 'mock-image.png';
const mockPrediction = {
    predicted_class: "FRESH",
    confidence_score: 0.975,
    message: "The item is classified as FRESH"
};
// --- END MOCK DATA ---

// A self-contained loader component for displaying the processing state.
const Loader = () => (
  <div className="flex flex-col items-center justify-center text-center p-8">
    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-400 mb-4"></div>
    <p className="text-green-400 font-bold text-xl mb-1">Analyzing Image...</p>
    <p className="text-slate-400 text-md">Please wait while we check the freshness.</p>
  </div>
);


const ProcessingPage = () => {
  const [imageURL, setImageURL] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // State to control the loading screen

  // Destructure file and prediction from mock data
  const { file, prediction } = { file: mockFile, prediction: mockPrediction };

  // This effect simulates an API call or processing delay.
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false); // Hide loader after 3 seconds
    }, 3000);

    // Clean up the timer if the component unmounts.
    return () => clearTimeout(timer);
  }, []); // The empty array ensures this effect runs only once on mount.


  // This effect creates a preview URL for the image.
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageURL(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Helper function to determine the color based on the prediction class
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
    <div className="min-h-screen bg-[#0D1117] text-slate-200 font-sans">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-900/50 via-[#0D1117] to-blue-900/50 opacity-30 z-0"></div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Consistent Header */}
        <header className="flex justify-between items-center py-6">
            <div className="flex items-center gap-3">
                <img src="/assets/rect_logo.jpg" alt="Freshsnapp Logo" className="w-8 h-8 rounded-md object-cover" />
                <span className="text-2xl font-bold text-white">Freshsnapp</span>
            </div>
             <button
              onClick={() => alert("This would navigate back to the landing page.")}
              className="bg-slate-700/50 text-slate-200 font-bold px-6 py-2 rounded-lg hover:bg-slate-600/50 transition-colors"
            >
               Analyze Another
            </button>
        </header>

        {/* Main Content Area */}
        <main className="py-12 flex flex-col items-center justify-center" style={{ minHeight: '60vh' }}>
          {isLoading ? (
            <Loader />
          ) : (
            <div className="w-full max-w-2xl bg-slate-800/50 rounded-2xl shadow-2xl p-8 border border-slate-700 text-center">
              <h2 className="text-3xl font-bold text-white mb-6">Analysis Complete</h2>

              {imageURL && (
                <img
                  src={imageURL}
                  alt="Uploaded produce preview"
                  className="max-h-64 mx-auto rounded-lg shadow-lg mb-8"
                />
              )}

              <div className="text-left max-w-md mx-auto space-y-5">
                <div className="bg-slate-900/50 p-4 rounded-lg">
                    <p className="text-sm text-slate-400 mb-1">Predicted Freshness</p>
                    <p className={`text-2xl font-bold ${getPredictionColor(prediction.predicted_class)}`}>
                      {prediction.predicted_class || "Unknown"}
                    </p>
                </div>
                 <div className="bg-slate-900/50 p-4 rounded-lg">
                    <p className="text-sm text-slate-400 mb-1">Confidence Score</p>
                    <p className="text-2xl font-bold text-white">
                       {(prediction.confidence_score * 100).toFixed(2)}%
                    </p>
                </div>
                {prediction.message && (
                   <p className="text-slate-400 text-center pt-2">{prediction.message}</p>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProcessingPage;

