import React from "react";
import { MapLayers } from "../../../../config/MapConst";
import {
  Train,
  Waves,
  Coins,
  Home,
  Building2,
  Map,
  Calculator,
  School,
  Landmark,
  ShoppingBasket,
  Hospital,
} from "lucide-react";
// ⬅️ Tambahin ikon Map sebagai default untuk layer auto

type LayerKey = keyof typeof MapLayers;

interface AnalysisOption {
  id: LayerKey;
  label: string;
  Icon: React.FC<{ size?: number; className?: string }>;
  bgColor: string;
  iconBg: string;
  iconColor: string;
  ringColor: string;
}

interface AnalysisPanelProps {
  selectedLayers: LayerKey[];
  toggleLayer: (layer: LayerKey) => void;
}

const availableLayers: LayerKey[] = Object.keys(MapLayers) as LayerKey[];

// Map khusus styling custom
const layerStyleMap: Partial<Record<LayerKey, AnalysisOption>> = {
  KERAWANAN_BANJIR: {
    id: "KERAWANAN_BANJIR",
    label: "Kerawanan Banjir",
    Icon: Waves,
    bgColor: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
    ringColor: "ring-blue-400",
  },
  HARGA_PREDIKSI: {
    id: "HARGA_PREDIKSI",
    label: "Prediksi Harga",
    Icon: Calculator,
    bgColor: "bg-red-50",
    iconBg: "bg-red-100",
    iconColor: "text-red-700",
    ringColor: "ring-red-400",
  },
  TRANSPORTASI_UMUM: {
    id: "TRANSPORTASI_UMUM",
    label: "Transportasi Umum",
    Icon: Train,
    bgColor: "bg-green-50",
    iconBg: "bg-green-100",
    iconColor: "text-green-700",
    ringColor: "ring-green-400",
  },
  REKOMENDASI_KAWASAN_PEMUKIMAN: {
    id: "REKOMENDASI_KAWASAN_PEMUKIMAN",
    label: "Rekomendasi Pemukiman",
    Icon: Home,
    bgColor: "bg-yellow-50",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-700",
    ringColor: "ring-yellow-400",
  },
  KEPADATAN_PENDUDUK: {
    id: "KEPADATAN_PENDUDUK",
    label: "Kepadatan Penduduk",
    Icon: Building2,
    bgColor: "bg-purple-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-700",
    ringColor: "ring-purple-400",
  },
  GAJI: {
    id: "GAJI",
    label: "Gaji",
    Icon: Coins,
    bgColor: "bg-orange-50",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-700",
    ringColor: "ring-orange-400",
  },
  SEKOLAH: {
    id: "SEKOLAH",
    label: "Sekolah",
    Icon: School,
    bgColor: "bg-teal-50",
    iconBg: "bg-teal-100",
    iconColor: "text-teal-700",
    ringColor: "ring-teal-400",
  },
  KANTOR_PEMERINTAH: {
    id: "KANTOR_PEMERINTAH",
    label: "Kantor Pemerintah",
    Icon: Landmark,
    bgColor: "bg-gray-50",
    iconBg: "bg-gray-100",
    iconColor: "text-gray-700",
    ringColor: "ring-gray-400",
  },
  PASAR: {
    id: "PASAR",
    label: "Pasar",
    Icon: ShoppingBasket,
    bgColor: "bg-yellow-50",
    iconBg: "bg-yellow-50",
    iconColor: "text-yellow-400",
    ringColor: "ring-yellow-200",
  },
  RUMAH_SAKIT: {
    id: "RUMAH_SAKIT",
    label: "Rumah Sakit",
    Icon: Hospital,
    bgColor: "bg-red-50",
    iconBg: "bg-gray-100",
    iconColor: "text-red-700",
    ringColor: "ring-gray-400",
  },
};

// Default style generator berdasarkan type
const generateDefaultStyle = (type: "scatterplot" | "polygon") => {
  if (type === "scatterplot") {
    return {
      Icon: Map,
      bgColor: "bg-indigo-50",
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-700",
      ringColor: "ring-indigo-400",
    };
  } else {
    return {
      Icon: Map,
      bgColor: "bg-gray-50",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-700",
      ringColor: "ring-gray-400",
    };
  }
};

// Helper untuk format label otomatis
const capitalizeWords = (text: string) => {
  return text
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export default function AnalysisPanel({
  selectedLayers,
  toggleLayer,
}: AnalysisPanelProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {availableLayers.map((layerId) => {
          const customOption = layerStyleMap[layerId];
          const layerConfig = MapLayers[layerId];

          const option: AnalysisOption = customOption ?? {
            id: layerId,
            label: capitalizeWords(layerId),
            ...generateDefaultStyle(layerConfig.type),
          };

          const isSelected = selectedLayers.includes(layerId);

          return (
            <div
              key={layerId}
              onClick={() => toggleLayer(layerId)}
              className={`cursor-pointer flex flex-col items-center justify-center 
                          p-4 rounded-2xl shadow-md transition-all duration-300
                          ${option.bgColor} ${
                isSelected ? `ring-2 ${option.ringColor}` : "ring-0"
              }
                          hover:shadow-lg`}
            >
              <div
                className={`w-12 h-12 mb-2 rounded-full flex items-center justify-center
                            ${option.iconBg} transition-all duration-300`}
              >
                <option.Icon className={`${option.iconColor}`} size={28} />
              </div>
              <h4 className="text-center text-sm font-medium text-gray-800">
                {option.label}
              </h4>
              <div className="w-6 h-0.5 bg-gray-400 rounded-full mt-4"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
