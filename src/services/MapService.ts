import maplibregl, { ControlPosition, IControl } from "maplibre-gl";
import { MapStyle } from "../config/MapConst";
import { Map, MapConfig } from "../models";
import MaplibreGeocoder, {
  CarmenGeojsonFeature,
  MaplibreGeocoderApi,
  MaplibreGeocoderApiConfig,
} from "@maplibre/maplibre-gl-geocoder";

export type MapGeocoderOptions = {
  /**
   * If true, search will be debounced.
   * @default false
   */
  searchDebouncing?: boolean;
};

class MapService {
  private _mapInstance: Map | null = null;

  /**
   * Initialize the map with the given configuration of type {@link MapConfig}. Can be called only once.
   *
   * The map will be initialized with the following controls:
   * - NavigationControl (VITE_MAP_NAVIGATION_CONTROL_POSITION)
   * - SearchGeocodeControl (VITE_MAP_SEARCH_GEOCODE_CONTROL_POSITION)
   * - MapboxOverlay (DeckGL Layer)
   * @param containerId
   * @param mapConfig
   */
  public initMap(containerRef: HTMLDivElement, mapConfig: MapConfig): void {
    if (this._mapInstance) return;
    this._mapInstance = new Map(containerRef, mapConfig);

    const controlPositions = new Set<string>([
      "top-left",
      "top-right",
      "bottom-left",
      "bottom-right",
    ]);

    const navControlPosition = controlPositions.has(
      import.meta.env.VITE_MAP_NAVIGATION_CONTROL_POSITION
    )
      ? (import.meta.env
          .VITE_MAP_NAVIGATION_CONTROL_POSITION as ControlPosition)
      : "top-right";
    const searchControlPosition = controlPositions.has(
      import.meta.env.VITE_MAP_SEARCH_GEOCODE_CONTROL_POSITION
    )
      ? (import.meta.env
          .VITE_MAP_SEARCH_GEOCODE_CONTROL_POSITION as ControlPosition)
      : "top-left";

    this._mapInstance.addControl(
      this.createNavigationControl(),
      navControlPosition
    );
    this._mapInstance.addControl(
      this.createSearchGeocodeControl({ searchDebouncing: true }),
      searchControlPosition
    );
  }

  public destroyMap(): void {
    if (!this._mapInstance) return;
    this._mapInstance.destroy();
    this._mapInstance = null;
  }

  /**
   * Set the map style
   * @param style
   */
  public setMapStyle(style: keyof typeof MapStyle): void {
    if (!this._mapInstance) throw new Error("Map not initiated");
    this._mapInstance.setStyle(style);
  }

  /**
   * Get the map instance
   */
  public getMap(): Map {
    if (!this._mapInstance) throw new Error("Map not initiated");
    return this._mapInstance;
  }

  private createNavigationControl(): IControl {
    const nav = new maplibregl.NavigationControl({
      showCompass: true,
      showZoom: true,
      visualizePitch: true,
      visualizeRoll: true,
    });

    return nav;
  }

  private createSearchGeocodeControl(options: MapGeocoderOptions): IControl {
    const geocoderApi: MaplibreGeocoderApi = {
      forwardGeocode: async (config: MaplibreGeocoderApiConfig) => {
        const features: CarmenGeojsonFeature[] = [];
        const countryCode = "id";
        const language = "id";
        const bbox = (import.meta.env.VITE_MAP_GEOCODE_BBOX as string)
          .split(",")
          .map((x) => parseFloat(x));
        const nominatimApi = `https://nominatim.openstreetmap.org/search?q=${
          config.query
        }&format=geojson&countrycodes=${countryCode}&viewbox=${bbox.join(
          ","
        )}&bounded=1&accept-language=${language}`;

        const geojson = await fetch(nominatimApi)
          .then((res) => res.json())
          .catch((e) => {
            console.error(`Failed to forwardGeocode with error: ${e}`);
            throw new Error(e); // TODO: Handle error, inform user about the error
          });

        for (const feature of geojson.features) {
          features.push({
            id: feature.properties.place_id,
            type: "Feature",
            language: language,
            text: feature.properties.name,
            place_name: feature.properties.display_name,
            place_type: feature.properties.type,
            properties: feature.properties,
            geometry: feature.geometry,
            bbox: feature.bbox,
          });
        }

        return {
          type: "FeatureCollection",
          features: features,
        };
      },
    };
    const geocoder = new MaplibreGeocoder(geocoderApi, {
      maplibregl: maplibregl,
      showResultsWhileTyping: options.searchDebouncing ?? false,
      minLength: 2,
    });

    return geocoder;
  }
}

const mapService = new MapService();
export { mapService };
