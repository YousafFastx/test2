import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { Button } from './Button';

interface AnalysisDisplayProps {
  result: AnalysisResult;
  onReset: () => void;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result, onReset }) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedExplanation, setCopiedExplanation] = useState(false);

  const copyToClipboard = (text: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full space-y-6 animate-fade-in">
      {/* Explanation Section */}
      <div className="bg-zinc-800/30 rounded-xl border border-zinc-700 overflow-hidden">
        <div className="p-4 border-b border-zinc-700 bg-zinc-800/50 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-zinc-100 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-lime-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Deep Explanation
          </h3>
          <Button 
            variant="ghost" 
            onClick={() => copyToClipboard(result.explanation, setCopiedExplanation)}
            className="text-xs py-1 px-2 h-8"
          >
            {copiedExplanation ? 'Copied!' : 'Copy'}
          </Button>
        </div>
        <div className="p-6 text-zinc-300 leading-relaxed whitespace-pre-wrap">
          {result.explanation}
        </div>
      </div>

      {/* Prompt Section */}
      <div className="bg-zinc-900/80 rounded-xl border border-lime-500/30 overflow-hidden shadow-lg shadow-lime-900/10">
        <div className="p-4 border-b border-lime-500/20 bg-lime-900/10 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-lime-100 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-lime-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd" />
            </svg>
            Generative Prompt
          </h3>
          <Button 
            variant="primary" 
            onClick={() => copyToClipboard(result.generativePrompt, setCopiedPrompt)}
            className="text-xs py-1 px-3 h-8"
          >
            {copiedPrompt ? 'Copied!' : 'Copy Prompt'}
          </Button>
        </div>
        <div className="p-6">
          <div className="font-mono text-sm text-lime-200/90 bg-black/60 p-4 rounded-lg border border-lime-500/20 leading-relaxed">
            {result.generativePrompt}
          </div>
          <p className="mt-4 text-xs text-zinc-500 text-center">
            Use this prompt in Midjourney, Stable Diffusion, or DALL-E to recreate the image.
          </p>
        </div>
      </div>

      <div className="flex justify-center pt-8 pb-4">
        <Button 
          variant="secondary" 
          onClick={onReset} 
          className="w-full md:w-auto px-8 py-3 border-zinc-600 hover:border-lime-400 hover:text-lime-400 transition-colors shadow-lg"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Analyze Another Image
        </Button>
      </div>
    </div>
  );
};