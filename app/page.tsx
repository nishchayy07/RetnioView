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
} from "lucide-react";
import { RetinalHealthGauge } from "@/components/RetinalHealthGauge";
import { ScanActionButton } from "@/components/ScanActionButton";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#e8f8e8] px-5 pt-12 pb-24">
      <div className="max-w-md mx-auto">
        <div className="text-sm text-gray-700 mb-1">6:41</div>
        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-1">Hello,</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Fundus Analysis
          </h1>

          <div className="bg-white rounded-full px-4 py-3 shadow-sm flex items-center gap-2 mb-5">
            <MapPin className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-700">Patient ID: #RF-2847</span>
          </div>
        </div>

        <div className="bg-white rounded-[28px] p-6 shadow-[0_2px_16px_rgba(0,0,0,0.08)] mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-gray-900">
              Retinal Health Score
            </h2>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                <RefreshCw className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                <Share2 className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>
          <div className="text-xs text-gray-500 mb-4">
            Right Eye Examination
          </div>
          <RetinalHealthGauge score={91} />
          <div className="text-center mt-2 text-xs text-gray-500">See More</div>
        </div>

        <div className="mb-5">
          <ScanActionButton />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center">
                <Activity className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-xs text-gray-600">Cup-to-Disc</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">0.41</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <span>Normal Range</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center">
                <Activity className="w-4 h-4 text-purple-600" />
              </div>
              <span className="text-xs text-gray-600">Vein Density</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">Normal</div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span>Optimal flow</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm mb-3">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                <Layers className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-sm font-semibold text-gray-900">
                Macular Thickness
              </span>
            </div>
            <button className="text-green-600 text-sm font-medium">→</button>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            245 <span className="text-lg text-gray-500">μm</span>
          </div>
          <div className="text-xs text-gray-500">Within healthy parameters</div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">
                  Artifact Check
                </div>
                <div className="text-xs text-gray-500">Image Quality</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">Clear</div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-8 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button className="flex flex-col items-center gap-1 text-green-600">
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <ClipboardList className="w-6 h-6" />
            <span className="text-xs">My Care</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <BarChart3 className="w-6 h-6" />
            <span className="text-xs">Insights</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
