import React, { useState } from 'react';
import { UploadedImage, AnalysisResult, AnalysisStatus } from './types';
import { analyzeImageDeeply } from './services/geminiService';
import { ImageUploader } from './components/ImageUploader';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { Button } from './components/Button';

// Updated Logo Component: Pure Text with styled X character
const FastxLogo = () => (
  <div className="flex items-baseline select-none">
    <span className="font-black text-3xl tracking-tighter text-white">FAST</span>
    <span className="font-black text-4xl tracking-tighter text-lime-400 ml-0.5">X</span>
  </div>
);

const App: React.FC = () => {
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = async (uploadedImage: UploadedImage) => {
    setImage(uploadedImage);
    setStatus(AnalysisStatus.ANALYZING);
    setError(null);

    try {
      const analysisResult = await analyzeImageDeeply(uploadedImage.base64, uploadedImage.mimeType);
      setResult(analysisResult);
      setStatus(AnalysisStatus.COMPLETED);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please try again or use a different image.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleReset = () => {
    setImage(null);
    setResult(null);
    setStatus(AnalysisStatus.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="cursor-pointer hover:opacity-90 transition-opacity" onClick={handleReset}>
             <FastxLogo />
          </div>
          
          <div className="flex items-center gap-4">
            {/* Header Reset Button for quick access */}
            {status !== AnalysisStatus.IDLE && (
              <Button 
                variant="ghost" 
                onClick={handleReset} 
                className="hidden md:flex text-zinc-400 hover:text-lime-400 hover:bg-zinc-900"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Analysis
              </Button>
            )}
            <div className="hidden sm:block text-xs font-mono text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
              Image Prompt Generator
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* Intro Text */}
        {status === AnalysisStatus.IDLE && (
          <div className="text-center max-w-3xl mb-12 animate-fade-in-up mt-8">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter uppercase">
              Visual <span className="text-lime-400">Decode</span> Protocol
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl mx-auto">
              Advanced reverse-engineering for generative AI. Upload an image to extract its DNA and generate a perfect recreation prompt.
            </p>
          </div>
        )}

        {/* Interaction Area */}
        <div className="w-full max-w-5xl">
          {status === AnalysisStatus.IDLE && (
            <div className="animate-fade-in">
               <ImageUploader onImageSelected={handleImageSelected} />
            </div>
          )}

          {(status === AnalysisStatus.ANALYZING || status === AnalysisStatus.COMPLETED || status === AnalysisStatus.ERROR) && image && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              
              {/* Left Column: Image Preview */}
              <div className="space-y-4 sticky top-24">
                 <div className="relative group rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
                    <img 
                      src={image.previewUrl} 
                      alt="Analysis Target" 
                      className="w-full h-auto object-cover max-h-[60vh]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-lime-400 text-sm font-bold tracking-wider uppercase">Source Asset</span>
                    </div>
                 </div>
                 
                 {status === AnalysisStatus.ANALYZING && (
                    <div className="bg-lime-900/10 border border-lime-500/20 p-4 rounded-lg flex items-center gap-3 animate-pulse">
                      <div className="w-2 h-2 bg-lime-400 rounded-full animate-ping"></div>
                      <span className="text-lime-400 font-mono text-sm">Processing visual vectors...</span>
                    </div>
                 )}

                 {status === AnalysisStatus.ERROR && (
                   <div className="bg-red-900/10 border border-red-500/20 p-4 rounded-lg text-red-400 text-sm flex flex-col gap-2">
                     <p className="font-semibold">Protocol Failed</p>
                     <p>{error}</p>
                     <Button variant="secondary" onClick={handleReset} className="w-full mt-2">Retry Protocol</Button>
                   </div>
                 )}

                 {/* Sidebar Reset Button - Available when complete */}
                 {status === AnalysisStatus.COMPLETED && (
                   <Button 
                     variant="secondary" 
                     onClick={handleReset} 
                     className="w-full mt-6 border-zinc-700 hover:border-lime-500 hover:text-lime-400 group"
                   >
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                     </svg>
                     Upload New Image
                   </Button>
                 )}
              </div>

              {/* Right Column: Results */}
              <div className="min-h-[400px]">
                {status === AnalysisStatus.ANALYZING && (
                  <div className="space-y-6">
                    {/* Skeleton Loader */}
                    <div className="h-64 bg-zinc-800/30 rounded-xl animate-pulse border border-zinc-800"></div>
                    <div className="h-48 bg-zinc-800/20 rounded-xl animate-pulse border border-zinc-800"></div>
                  </div>
                )}

                {status === AnalysisStatus.COMPLETED && result && (
                  <AnalysisDisplay result={result} onReset={handleReset} />
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Fastx Image Prompt Generator.</p>
          <p className="mt-2 md:mt-0">Powered by Gemini 2.5 Flash</p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;