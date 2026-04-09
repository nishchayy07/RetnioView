"use client";

import { useState, useRef, useEffect } from "react";
import {
  CheckCircle,
  MapPin,
  RefreshCw,
  Share2,
  Upload,
  ActivitySquare,
  Loader2
} from "lucide-react";
import { RetinalHealthGauge } from "@/components/RetinalHealthGauge";

export default function HomePage() {
  const [appState, setAppState] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [displayedScore, setDisplayedScore] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (appState === 'complete') {
      let start = 0;
      const end = 91;
      const duration = 1500;
      const startTimestamp = performance.now();

      const step = (timestamp: number) => {
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setDisplayedScore(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    } else {
      setDisplayedScore(0);
    }
  }, [appState]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setAppState('analyzing');
      setTimeout(() => {
        setAppState('complete');
      }, 3000);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerUpload = () => {
    if (appState !== 'analyzing') {
      fileInputRef.current?.click();
    }
  };

  const isComplete = appState === 'complete';

  return (
    <div className="min-h-screen bg-[#eaf3eb] pt-12 pb-12 px-5 font-sans">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <div className="text-sm text-gray-600 mb-1 flex items-center gap-2">
            <img src="/logo.png" alt="RetinoView Logo" className="w-6 h-6 object-contain" />
            Hello,
          </div>
          <h1 className="text-[32px] leading-none font-bold text-[#0d1f22] mb-5 tracking-tight">
            Fundus Analysis
          </h1>

          <div className="bg-white rounded-full px-5 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-[#3f4a4d] font-medium">Patient ID: #RF-2847</span>
          </div>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_16px_rgba(0,0,0,0.03)] mb-5 relative overflow-hidden">
          {appState === 'analyzing' && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-[32px]">
              <Loader2 className="w-10 h-10 text-[#52b788] animate-spin mb-3" />
              <div className="text-[15px] font-bold text-[#0d1f22]">Analyzing retinal image...</div>
            </div>
          )}
        
          <div className="flex items-start justify-between mb-1">
            <div>
              <h2 className="text-[17px] font-bold text-[#0d1f22] mb-1">
                Retinal Health Score
              </h2>
              <div className="text-[13px] text-gray-500">
                Right Eye Examination
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setAppState('idle')} 
                disabled={appState === 'analyzing'} 
                className="p-1 hover:bg-gray-50 rounded-full transition-colors text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Reset Analysis"
              >
                <RefreshCw className="w-[18px] h-[18px]" />
              </button>
              <button className="p-1 hover:bg-gray-50 rounded-full transition-colors text-gray-500">
                <Share2 className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>
          
          <div className="py-2 relative">
            <RetinalHealthGauge score={displayedScore} />
          </div>
          
          <div className="mt-2 mb-4">
            <div className="text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-2">Probable Conditions</div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide min-h-[40px]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {!isComplete ? (
                <div className="text-[13px] text-gray-400 italic mt-1">Awaiting scan...</div>
              ) : (
                <>
                  <div className="bg-red-500 text-white text-[12px] font-semibold px-4 py-2 rounded-full whitespace-nowrap shadow-sm">Diabetic Retinopathy</div>
                  <div className="bg-red-500 text-white text-[12px] font-semibold px-4 py-2 rounded-full whitespace-nowrap shadow-sm">Glaucoma Suspect</div>
                  <div className="bg-red-500 text-white text-[12px] font-semibold px-4 py-2 rounded-full whitespace-nowrap shadow-sm">Macular Degeneration</div>
                </>
              )}
            </div>
          </div>

          <div className="text-center mt-2">
            <button className="text-[13px] text-gray-500 font-medium">See More</button>
          </div>
        </div>

        <div className="mb-6">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept="image/*" 
            className="hidden" 
          />
          <button 
            onClick={triggerUpload}
            disabled={appState === 'analyzing'}
            className={`w-full ${appState === 'analyzing' ? 'bg-gray-400' : 'bg-[#52b788] hover:bg-[#40916c]'} rounded-3xl p-5 shadow-[0_4px_12px_rgba(82,183,136,0.15)] text-left flex items-center justify-between transition-all active:scale-95`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border-[1.5px] border-white/30 flex items-center justify-center">
                {appState === 'analyzing' ? (
                  <Loader2 className="w-6 h-6 text-white animate-spin" />
                ) : (
                  <Upload className="w-6 h-6 text-white" />
                )}
              </div>
              <div>
                <div className="font-bold text-[18px] text-white tracking-tight mb-0.5">
                  {isComplete ? 'Upload Another' : appState === 'analyzing' ? 'Analyzing...' : 'Upload Image'}
                </div>
                <div className="text-[13px] text-white/90 font-medium tracking-wide">Import fundus image</div>
              </div>
            </div>
            <div className="text-white opacity-80 text-xl font-medium pr-2">→</div>
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 mb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <div className="bg-white rounded-[28px] px-5 py-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left w-[200px] flex-shrink-0 flex flex-col">
            <div className="flex border-none items-center gap-2 mb-2">
              <div className="w-[30px] h-[30px] rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                <ActivitySquare className="w-4 h-4 text-green-600 stroke-[2]" />
              </div>
              <span className="text-[13px] text-[#3f4a4d] font-bold">Cup-to-Disc</span>
            </div>
            <div className="text-[11px] text-gray-500 mb-4 leading-snug h-[32px]">Ratio of optic cup to disc. High values hint at glaucoma.</div>
            <div className="mt-auto">
              <div className="text-[32px] font-bold text-[#0d1f22] mb-1 tracking-tight">{isComplete ? '0.41' : '--'}</div>
              <div className={`text-[12px] font-medium tracking-wide ${isComplete ? 'text-green-600' : 'text-gray-400'}`}>
                {isComplete ? 'Normal Range' : 'Awaiting Scan'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[28px] px-5 py-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left w-[200px] flex-shrink-0 flex flex-col">
            <div className="flex border-none items-center gap-2 mb-2">
              <div className="w-[30px] h-[30px] rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0">
                <ActivitySquare className="w-4 h-4 text-[#8b5cf6] stroke-[2]" />
              </div>
              <span className="text-[13px] text-[#3f4a4d] font-bold">Vein Density</span>
            </div>
            <div className="text-[11px] text-gray-500 mb-4 leading-snug h-[32px]">Density of retinal vein network. Maps vascular changes.</div>
            <div className="mt-auto">
              <div className="text-[32px] font-bold text-[#0d1f22] mb-1 tracking-tight">{isComplete ? 'Normal' : '--'}</div>
              <div className={`text-[12px] font-medium tracking-wide ${isComplete ? 'text-gray-500' : 'text-gray-400'}`}>
                {isComplete ? 'Optimal flow' : 'Awaiting Scan'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[28px] px-5 py-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left w-[200px] flex-shrink-0 flex flex-col">
            <div className="flex border-none items-center gap-2 mb-2">
              <div className="w-[30px] h-[30px] rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                <ActivitySquare className="w-4 h-4 text-blue-500 stroke-[2]" />
              </div>
              <span className="text-[13px] text-[#3f4a4d] font-bold">Branch Points</span>
            </div>
            <div className="text-[11px] text-gray-500 mb-4 leading-snug h-[32px]">Count of vessel bifurcations indicating network complexity.</div>
            <div className="mt-auto">
              <div className="text-[32px] font-bold text-[#0d1f22] mb-1 tracking-tight">{isComplete ? '14' : '--'}</div>
              <div className={`text-[12px] font-medium tracking-wide ${isComplete ? 'text-blue-500' : 'text-gray-400'}`}>
                {isComplete ? 'Normal count' : 'Awaiting Scan'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[28px] px-5 py-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left w-[200px] flex-shrink-0 flex flex-col">
            <div className="flex border-none items-center gap-2 mb-2">
              <div className="w-[30px] h-[30px] rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                <ActivitySquare className="w-4 h-4 text-orange-500 stroke-[2]" />
              </div>
              <span className="text-[13px] text-[#3f4a4d] font-bold">Tortuosity</span>
            </div>
            <div className="text-[11px] text-gray-500 mb-4 leading-snug h-[32px]">Vessel curvature index. High tortuosity indicates issues.</div>
            <div className="mt-auto">
              <div className="text-[32px] font-bold text-[#0d1f22] mb-1 tracking-tight">{isComplete ? 'Low' : '--'}</div>
              <div className={`text-[12px] font-medium tracking-wide ${isComplete ? 'text-orange-500' : 'text-gray-400'}`}>
                {isComplete ? 'Healthy vessels' : 'Awaiting Scan'}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[28px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-[42px] h-[42px] rounded-full ${isComplete ? 'bg-green-50' : 'bg-gray-50'} flex items-center justify-center`}>
                <CheckCircle className={`w-[20px] h-[20px] ${isComplete ? 'text-green-600' : 'text-gray-400'}`} />
              </div>
              <div>
                <div className="text-[15px] font-bold text-[#0d1f22]">
                  Artifact Check
                </div>
                <div className="text-[12px] text-gray-500 mt-0.5 max-w-[200px] leading-snug">Analyzes image quality and clarity.</div>
              </div>
            </div>
            <div className={`text-[18px] font-bold pr-2 ${isComplete ? 'text-green-600' : 'text-gray-400'}`}>
              {isComplete ? 'Clear' : '--'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
