import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { MapLayers, MapStyle } from "../config/MapConst";
import { MapboxOverlay } from "@deck.gl/mapbox";
import "@maplibre/maplibre-gl-geocoder/dist/maplibre-gl-geocoder.css";
import { Layer } from "deck.gl";

export type MapConfig = {
  style: keyof typeof MapStyle;
  center: maplibregl.LngLatLike;
  zoom: number;
  onMove?: (center: maplibregl.LngLat) => void;
  onZoom?: (zoom: number) => void;
};

class Map {
  private mapInstance: maplibregl.Map;
  private mapOverlay: MapboxOverlay;
  private layers: { [key: string]: Layer } = {};

  constructor(containerRef: HTMLDivElement, mapConfig: MapConfig) {
    this.mapInstance = new maplibregl.Map({
      container: containerRef,
      style: MapStyle[mapConfig.style],
      center: mapConfig.center,
      zoom: mapConfig.zoom,
    });

    this.mapInstance.on("moveend", () => {
      mapConfig.onMove?.(this.mapInstance.getCenter());
    });

    this.mapInstance.on("zoomend", () => {
      mapConfig.onZoom?.(this.mapInstance.getZoom());
    });

    this.mapOverlay = new MapboxOverlay({
      interleaved: true,
    });

    this.mapInstance.addControl(this.mapOverlay);
  }

  public destroy(): void {
    this.mapInstance.remove();
  }

  public setStyle(style: keyof typeof MapStyle): void {
    this.mapInstance.setStyle(MapStyle[style]);
  }

  public addControl(
    control: maplibregl.IControl,
    position: maplibregl.ControlPosition
  ): void {
    this.mapInstance.addControl(control, position);
  }

  public updateLayer(layer: Layer): void {
    this.layers[layer.id] = layer;
    this.mapOverlay.setProps({ layers: Object.values(this.layers) });
  }

  public hasLayer(mapLayer: keyof typeof MapLayers): boolean {
    return this.layers[MapLayers[mapLayer].id] !== undefined;
  }

  public isLayerVisible(mapLayer: keyof typeof MapLayers): boolean {
    return this.layers[MapLayers[mapLayer].id].props.visible;
  }

  public hideLayer(mapLayer: keyof typeof MapLayers): void {
    this.layers[MapLayers[mapLayer].id] = this.layers[
      MapLayers[mapLayer].id
    ].clone({ visible: false });
    this.mapOverlay.setProps({ layers: Object.values(this.layers) });
  }

  public showLayer(mapLayer: keyof typeof MapLayers): void {
    this.layers[MapLayers[mapLayer].id] = this.layers[
      MapLayers[mapLayer].id
    ].clone({ visible: true });
    this.mapOverlay.setProps({ layers: Object.values(this.layers) });
  }
}

export { Map };
