import { MapStyle } from "../config";
import { mapService, layerService } from "../services";
import { MapConfig } from "../models";
import { FilterCriteria, MapLayers } from "../config";

class MapController {
  /**
   * Initialize the map with default configuration. Can be called only once.
   * @param containerId Id of the HTML element to contain the map.
   */
  public async initMap(containerRef: HTMLDivElement): Promise<void> {
    const url = new URL(window.location.href);

    const center: [number, number] = [
      url.searchParams.get("x") ??
        import.meta.env.VITE_MAP_CENTER_LONGITUDE ??
        0.0,
      url.searchParams.get("y") ??
        import.meta.env.VITE_MAP_CENTER_LATITUDE ??
        0.0,
    ];
    const style: keyof typeof MapStyle =
      import.meta.env.VITE_MAP_STYLE in MapStyle
        ? import.meta.env.VITE_MAP_STYLE
        : "LIGHT";

    const defaultMapConfig: MapConfig = {
      style: style,
      center: center,
      zoom: url.searchParams.get("z") ?? import.meta.env.VITE_MAP_ZOOM ?? 14,
      onMove: (center) => {
        url.searchParams.set("x", center.lng.toString());
        url.searchParams.set("y", center.lat.toString());
        window.history.replaceState({}, "", url.toString());
      },
      onZoom: (zoom) => {
        url.searchParams.set("z", zoom.toString());
        window.history.replaceState({}, "", url.toString());
      },
    };

    mapService.initMap(containerRef, defaultMapConfig);
  }

  public async initLayers(
    setTooltip: (value: { data: string[]; x: number; y: number } | null) => void
  ): Promise<void> {
    await layerService.initLayers(setTooltip);

    // Filter, bisa pakai FilterCriteria atau SQL langsung
    // await layerService.filterLayer("STATION", [{column: 'name', value: 'Stasiun Gambir', operator: '='}]);
    // await layerService.filterLayer("STATION", "SELECT ST_AsWkb(geometry) as geom FROM train_station.parquet WHERE name = 'Stasiun Gambir'");

    // layerService.showLayer("STATION");
  }

  public destroyMap(): void {
    console.log("Destroying map...");
    mapService.destroyMap();
    console.log("Map destroyed.");
  }

  /**
   * Set the map style
   * @param style MapStyle
   */
  public setMapStyle(style: keyof typeof MapStyle): void {
    mapService.setMapStyle(style);
  }

  public async filterLayer(
    layerId: keyof typeof MapLayers,
    criterias: FilterCriteria[]
  ): Promise<void> {
    await layerService.filterLayer(layerId, criterias);
  }

  public async filterLayerSQL(
    layerId: keyof typeof MapLayers,
    sql: string
  ): Promise<void> {
    await layerService.filterLayer(layerId, sql);
  }

  public isLayerVisible(layerId: keyof typeof MapLayers): boolean {
    return layerService.isLayerVisible(layerId);
  }

  public showLayer(layerId: keyof typeof MapLayers): void {
    layerService.showLayer(layerId);
  }

  public hideLayer(layerId: keyof typeof MapLayers): void {
    layerService.hideLayer(layerId);
  }
}

export const mapController = new MapController();
