import { useCallback, useEffect, useState } from "react";
import BaseMap from "../components/maps/Base-Map";
import DataWidget from "../components/maps/widget/Data-Widget";
import { mapController } from "../../controllers";
import Navbar from "../components/Navbar";

const Maps = () => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [layersLoaded, setLayersLoaded] = useState(false);
  const [loadingText, setLoadingText] = useState("Loading map...");
  const [tooltip, setTooltip] = useState<{
    data: string[];
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    if (mapLoaded) {
      setLoadingText("Loading layers...");
      mapController
        .initLayers((value) => {
          if (value) {
            setTooltip(value as { data: string[]; x: number; y: number });
          } else {
            setTooltip(null);
          }
        })
        .then(() => setLayersLoaded(true));
    }
  }, [mapLoaded]);

  useEffect(() => {
    if (layersLoaded) {
      setLoadingText("");
    }
  }, [layersLoaded]);

  const handleMapLoaded = useCallback(() => {
    setMapLoaded(true);
  }, []);

  return (
    <div className="relative w-full h-screen">
      <BaseMap onMapLoaded={handleMapLoaded} />
      <Navbar />

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 max-w-xs p-2 rounded-md shadow-md bg-white text-xs text-gray-800 pointer-events-none"
          style={{
            left: tooltip.x + 10,
            top: tooltip.y + 10,
          }}
        >
          {tooltip.data.map((item, idx) => (
            <div key={idx} className="mb-1 last:mb-0">
              {item}
            </div>
          ))}
        </div>
      )}

      <DataWidget loadingText={loadingText} layersLoaded={layersLoaded} />
    </div>
  );
};

export default Maps;
