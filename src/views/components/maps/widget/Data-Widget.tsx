import { useState, useEffect, useRef } from "react";
import { Database, X } from "lucide-react";
import maplibregl from "maplibre-gl";
import { mapController } from "../../../../controllers";
import AnalysisPanel from "./Analysis-Panel";
import QueryPanel from "./Query-Panel";
import { MapLayers } from "../../../../config/MapConst";

type LayerKey = keyof typeof MapLayers;

// ⬇ Props sekarang hanya terima loadingText
interface DataWidgetProps {
  loadingText: string;
  layersLoaded: boolean; // Masih ada, walau belum dipakai di bawah
}

const tabLabels = [
  { id: "analisis" as const, label: "Analisis" },
  { id: "custom" as const, label: "Custom Query" },
];

type TabId = (typeof tabLabels)[number]["id"];

export default function DataWidget({ loadingText }: DataWidgetProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("analisis");
  const [selectedLayers, setSelectedLayers] = useState<LayerKey[]>([]);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    const mapInstance = (window as any).map as maplibregl.Map | undefined;
    if (mapInstance) {
      mapRef.current = mapInstance;
      const visibleLayers = (Object.keys(MapLayers) as LayerKey[]).filter(
        (layer) => mapController.isLayerVisible(layer)
      );
      setSelectedLayers(visibleLayers);
    }
  }, []);

  const toggleLayer = (layer: LayerKey) => {
    setSelectedLayers((prevSelected) => {
      const isActive = prevSelected.includes(layer);

      if (isActive) {
        mapController.hideLayer(layer);
        return prevSelected.filter((l) => l !== layer);
      } else {
        mapController.showLayer(layer);
        return [...prevSelected, layer];
      }
    });
  };

  const renderContent = () => {
    if (activeTab === "analisis") {
      return (
        <AnalysisPanel
          selectedLayers={selectedLayers}
          toggleLayer={toggleLayer}
        />
      );
    }
    if (activeTab === "custom") {
      return <QueryPanel />;
    }
    return null;
  };

  return (
    <>
      {open && (
        <div
          className="fixed bottom-20 left-4 right-4 sm:left-4 sm:right-auto z-50
                     w-auto sm:w-80 md:w-96 lg:w-1/4 h-4/5 overflow-y-auto
                     rounded-lg bg-white p-4 shadow-lg"
        >
          {/* Tabs */}
          <div className="mb-4 flex border-b border-gray-200 text-sm">
            {tabLabels.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 pb-2 pt-1 text-center font-medium transition-colors ${
                  activeTab === id
                    ? "border-b-2 border-blue-800 text-blue-800"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div>{renderContent()}</div>

          {/* Loading text */}
          {loadingText && (
            <div className="mt-4 text-center text-xs text-gray-500">
              {loadingText}
            </div>
          )}
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Tutup widget" : "Buka widget"}
        className="fixed bottom-4 left-4 z-50 flex h-12 w-12 items-center justify-center 
                   rounded-full bg-blue-800 text-white text-xl shadow-lg transition hover:bg-blue-900"
      >
        {open ? <X size={24} /> : <Database size={24} />}
      </button>
    </>
  );
}
