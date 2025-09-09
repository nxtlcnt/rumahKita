import React, { useRef, useEffect } from "react";
import { mapController } from "../../../controllers";

interface BaseMapProps {
  onMapLoaded: () => void;
}

const BaseMap: React.FC<BaseMapProps> = ({ onMapLoaded }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    mapController
      .initMap(el)
      .then(onMapLoaded)
      .catch((error) => {
        console.error("Error initializing map:", error);
      });
  }, [onMapLoaded]);

  return <div ref={containerRef} className="fixed inset-0 w-full h-full" />;
};

export default BaseMap;
