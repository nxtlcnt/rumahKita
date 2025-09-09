import { useState } from "react";
import { MapLayers } from "../../../../config/MapConst";
import { mapController } from "../../../../controllers";
import { RotateCcw } from "lucide-react";

type LayerKey = keyof typeof MapLayers;

export default function QueryPanel() {
  const availableLayers: LayerKey[] = Object.keys(MapLayers) as LayerKey[];

  const [query, setQuery] = useState("");
  const [fullQuery, setFullQuery] = useState("");
  const [selectedLayer, setSelectedLayer] = useState<LayerKey | "">(""); // ⬅️ Default kosong
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleApplyQuery = async () => {
    if (!selectedLayer) {
      setMessage({ text: "Pilih layer terlebih dahulu!", type: "error" });
      return;
    }
    if (!fullQuery.trim()) {
      setMessage({ text: "Query tidak boleh kosong!", type: "error" });
      return;
    }

    try {
      setLoading(true);
      await mapController.filterLayerSQL(selectedLayer as LayerKey, fullQuery);
      setMessage({
        text: "Query berhasil diterapkan ke layer!",
        type: "success",
      });
    } catch (error) {
      console.error(error);
      setMessage({ text: "Gagal menerapkan query ke layer.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setQuery("");
    setSelectedLayer(""); // ⬅️ Reset ke kosong
    for(const layer of availableLayers) {
      await mapController.filterLayerSQL(layer, "");
    }
    setMessage(null);
  };

  return (
    <div className="space-y-6 text-gray-700">
      {/* Judul + Tombol Reset */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-bold">Custom Query ke Peta</h2>
        <button
          onClick={handleReset}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-700 transition"
          title="Reset Form"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      {/* Dropdown pilih layer */}
      <div className="space-y-1 text-left">
        <label htmlFor="layer" className="text-sm font-medium">
          Pilih Layer:
        </label>
        <select
          id="layer"
          value={selectedLayer}
          onChange={(e) => setSelectedLayer(e.target.value as LayerKey)}
          className="w-full rounded border p-2 focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="" disabled>
            -- Pilih Layer --
          </option>
          {availableLayers.map((layer) => (
            <option key={layer} value={layer}>
              {layer}
            </option>
          ))}
        </select>
      </div>

      {/* Input Query */}
      <div className="space-y-1 text-left">
        <label htmlFor="query" className="text-sm font-medium">
          Tulis SQL Query:
        </label>
        <textarea
          id="query"
          rows={5}
          readOnly={!selectedLayer}
          value={selectedLayer ? "SELECT *, ST_AsWkb(geometry) as geom FROM "
              + MapLayers[selectedLayer].tableName + query
            : ""}
          onChange={(e) => {
            if (!selectedLayer) return;

            const fullText = e.target.value;
            const prefix = "SELECT *, ST_AsWkb(geometry) as geom FROM " + MapLayers[selectedLayer].tableName;
            const query = fullText.slice(prefix.length, fullText.length);
            setFullQuery(fullText);
            setQuery(query);
          }}
          className="w-full rounded border p-2 focus:ring-2 focus:ring-blue-500"
          placeholder="contoh: SELECT * FROM fasilitas_umum WHERE type = 'Rumah Sakit'"
        />
      </div>

      {/* Tombol Apply */}
      <div className="flex gap-2">
        <button
          onClick={handleApplyQuery}
          disabled={loading || !selectedLayer}
          className="w-full px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Applying..." : "Apply Query"}
        </button>
      </div>

      {/* Pesan */}
      {message && (
        <p
          className={`mt-2 text-sm ${
            message.type === "success" ? "text-green-600" : "text-red-600"
          }`}
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
