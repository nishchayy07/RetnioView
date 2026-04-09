import {
  Activity,
  Layers,
  CheckCircle,
  Home,
  ClipboardList,
  BarChart3,
  User,
  MapPin,
  RefreshCw,
  Share2,
  Camera,
  Upload,
  ActivitySquare
} from "lucide-react";
import { RetinalHealthGauge } from "@/components/RetinalHealthGauge";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#eaf3eb] pt-12 pb-12 px-5 font-sans">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <div className="text-sm text-gray-600 mb-1">Hello,</div>
          <h1 className="text-[32px] leading-none font-bold text-[#0d1f22] mb-5 tracking-tight">
            Fundus Analysis
          </h1>

          <div className="bg-white rounded-full px-5 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-[#3f4a4d] font-medium">Patient ID: #RF-2847</span>
          </div>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_16px_rgba(0,0,0,0.03)] mb-5">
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
              <button className="p-1 hover:bg-gray-50 rounded-full transition-colors text-gray-500">
                <RefreshCw className="w-[18px] h-[18px]" />
              </button>
              <button className="p-1 hover:bg-gray-50 rounded-full transition-colors text-gray-500">
                <Share2 className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>
          
          <div className="py-2">
            <RetinalHealthGauge score={91} />
          </div>
          
          <div className="mt-2 mb-4">
            <div className="text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-2">Probable Conditions</div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              <div className="bg-red-500 text-white text-[12px] font-semibold px-4 py-2 rounded-full whitespace-nowrap shadow-sm">Diabetic Retinopathy</div>
              <div className="bg-red-500 text-white text-[12px] font-semibold px-4 py-2 rounded-full whitespace-nowrap shadow-sm">Glaucoma Suspect</div>
              <div className="bg-red-500 text-white text-[12px] font-semibold px-4 py-2 rounded-full whitespace-nowrap shadow-sm">Macular Degeneration</div>
            </div>
          </div>

          <div className="text-center mt-2">
            <button className="text-[13px] text-gray-500 font-medium">See More</button>
          </div>
        </div>

        <div className="mb-6">
          <button className="w-full bg-[#52b788] rounded-3xl p-5 shadow-[0_4px_12px_rgba(82,183,136,0.15)] text-left flex items-center justify-between transition-transform active:scale-95">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border-[1.5px] border-white/30 flex items-center justify-center">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-[18px] text-white tracking-tight mb-0.5">Upload Image</div>
                <div className="text-[13px] text-white/90 font-medium tracking-wide">Import fundus image</div>
              </div>
            </div>
            <div className="text-white opacity-80 text-xl font-medium pr-2">→</div>
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 mb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <div className="bg-white rounded-[28px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left min-w-[160px] flex-shrink-0">
            <div className="flex border-none items-center gap-2 mb-4">
              <div className="w-[30px] h-[30px] rounded-full bg-green-50 flex items-center justify-center">
                <ActivitySquare className="w-4 h-4 text-green-600 stroke-[2]" />
              </div>
              <span className="text-[13px] text-[#3f4a4d] font-medium">Cup-to-Disc</span>
            </div>
            <div className="text-[32px] font-bold text-[#0d1f22] mb-1 tracking-tight">0.41</div>
            <div className="text-[12px] text-green-600 font-medium tracking-wide">
              Normal Range
            </div>
          </div>

          <div className="bg-white rounded-[28px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left min-w-[160px] flex-shrink-0">
            <div className="flex border-none items-center gap-2 mb-4">
              <div className="w-[30px] h-[30px] rounded-full bg-purple-50 flex items-center justify-center">
                <ActivitySquare className="w-4 h-4 text-[#8b5cf6] stroke-[2]" />
              </div>
              <span className="text-[13px] text-[#3f4a4d] font-medium">Vein Density</span>
            </div>
            <div className="text-[32px] font-bold text-[#0d1f22] mb-1 tracking-tight">Normal</div>
            <div className="text-[12px] text-gray-500 font-medium tracking-wide">
              Optimal flow
            </div>
          </div>

          <div className="bg-white rounded-[28px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left min-w-[160px] flex-shrink-0">
            <div className="flex border-none items-center gap-2 mb-4">
              <div className="w-[30px] h-[30px] rounded-full bg-blue-50 flex items-center justify-center">
                <ActivitySquare className="w-4 h-4 text-blue-500 stroke-[2]" />
              </div>
              <span className="text-[13px] text-[#3f4a4d] font-medium">Branch Points</span>
            </div>
            <div className="text-[32px] font-bold text-[#0d1f22] mb-1 tracking-tight">14</div>
            <div className="text-[12px] text-blue-500 font-medium tracking-wide">
              Normal count
            </div>
          </div>

          <div className="bg-white rounded-[28px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left min-w-[160px] flex-shrink-0">
            <div className="flex border-none items-center gap-2 mb-4">
              <div className="w-[30px] h-[30px] rounded-full bg-orange-50 flex items-center justify-center">
                <ActivitySquare className="w-4 h-4 text-orange-500 stroke-[2]" />
              </div>
              <span className="text-[13px] text-[#3f4a4d] font-medium">Tortuosity</span>
            </div>
            <div className="text-[32px] font-bold text-[#0d1f22] mb-1 tracking-tight">Low</div>
            <div className="text-[12px] text-orange-500 font-medium tracking-wide">
              Healthy vessels
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[28px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-[42px] h-[42px] rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle className="w-[20px] h-[20px] text-green-600" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-[#0d1f22]">
                  Artifact Check
                </div>
                <div className="text-[13px] text-gray-500 font-medium mt-0.5">Image Quality</div>
              </div>
            </div>
            <div className="text-[18px] font-bold text-green-600 pr-2">Clear</div>
          </div>
        </div>
      </div>
    </div>
  );
}
