import { mapRepository } from "../repository";
import { ScatterplotLayer, PolygonLayer } from "@deck.gl/layers";
import { mapService } from "./MapService";
import { MapLayers, FilterCriteria } from "../config";
import { tableToIPC } from "apache-arrow";
import { dispatchGeomWorker } from "../workers";

export type PersistentLayer = {
  id: keyof typeof MapLayers;
  visible: boolean;
  version: number;
  sql: string;
};

class LayerService {
  private setTooltip: (
    value: { data: string[]; x: number; y: number } | null
  ) => void = () => {};

  /**
   * Initialize all layers of {@link MapLayers} on the map based on the persisted local storage data or add new layers if not found.
   *
   * All new layers will be hidden by default
   * @throws Error if failed to add layer
   * @requires {@link mapService.initMap} to be called first
   */
  public async initLayers(
    setTooltip: (value: { data: string[]; x: number; y: number } | null) => void
  ): Promise<void> {
    this.setTooltip = setTooltip;
    const map = mapService.getMap();
    await mapRepository.init();

    const notAddedLayers = [];
    for (const layer of Object.keys(MapLayers)) {
      const restoredLayer = await this.restorePersistentLayer(
        layer as keyof typeof MapLayers
      );
      if (restoredLayer) map.updateLayer(restoredLayer);
      else notAddedLayers.push(layer);
    }

    for (const layer of notAddedLayers) {
      try {
        await this.addLayer(layer as keyof typeof MapLayers);
      } catch (e) {
        console.error(`Failed to add layer with error: ${e}`);
      }
    }
  }

  /**
   * Filter a layer on the map based on {@link FilterCriteria}
   * @param layerId Id of the layer to be filtered
   * @param criterias Array of filter criteria
   * @throws Error if layer with the given id is not found or initiated
   */
  public async filterLayer(
    layerId: keyof typeof MapLayers,
    criterias: FilterCriteria[]
  ): Promise<void>;
  /**
   * Filter a layer on the map based on SQL query
   * @param layerId
   * @param query
   * @throws Error if layer with the given id is not found or initiated
   */
  public async filterLayer(
    layerId: keyof typeof MapLayers,
    query: string
  ): Promise<void>;

  public async filterLayer(
    layerId: keyof typeof MapLayers,
    filter: FilterCriteria[] | string
  ): Promise<void> {
    const map = mapService.getMap();
    if (!map.hasLayer(layerId))
      throw new Error(`Layer with id ${layerId} not found`);

    const query =
      typeof filter === "string"
        ? filter.trim() === ""
          ? this.buildSQLFromCriterias(layerId, [])
          : filter
        : this.buildSQLFromCriterias(layerId, filter);
    const visible = map.isLayerVisible(layerId);

    try {
      const data = await this.fetchLayerData(query);
      console.log("Data", data);
      const newLayer = this.createLayer(layerId, data, visible);
      map.updateLayer(newLayer);

      this.persistLayer(layerId, query, visible);
    } catch (e) {
      console.error(`Failed to filter layer with error: ${e}`);
      throw e;
    }
  }

  /**
   * Add a new layer to the map, the layer will be hidden by default
   *
   * If the layer already exists, it will be replaced
   * @param layerId Id of the layer to be added
   * @throws Error if failed to add layer
   */
  public async addLayer(layerId: keyof typeof MapLayers): Promise<void> {
    try {
      const query = this.buildSQLFromCriterias(layerId, []);
      const data = await this.fetchLayerData(query);

      const layer: ScatterplotLayer | PolygonLayer = this.createLayer(
        layerId,
        data,
        false
      );
      const map = mapService.getMap();
      map.updateLayer(layer);

      this.persistLayer(layerId, query, false);
    } catch (e) {
      console.error(
        `Failed to add ${layerId} layer with error: ${(e as Error).message}`
      );
      throw e;
    }
  }

  /**
   * Show a layer on the map
   * @param layerId Id of the layer to be shown
   */
  public showLayer(layerId: keyof typeof MapLayers): void {
    const map = mapService.getMap();
    map.showLayer(layerId);

    this.persistLayer(layerId, undefined, true);
  }

  /**
   * Hide a layer on the map
   * @param layerId Id of the layer to be hidden
   */
  public hideLayer = (layerId: keyof typeof MapLayers): void => {
    const map = mapService.getMap();
    map.hideLayer(layerId);

    this.persistLayer(layerId, undefined, false);
  };

  /**
   * Check if a layer is visible on the map
   * @param layerId Id of the layer to be checked
   * @returns true if the layer is visible, false otherwise
   */
  public isLayerVisible(layerId: keyof typeof MapLayers): boolean {
    const map = mapService.getMap();
    return map.isLayerVisible(layerId);
  }

  private persistLayer(
    layerId: keyof typeof MapLayers,
    sql: string | undefined,
    visible: boolean | undefined
  ): void {
    const persistentLayer = JSON.parse(
      localStorage.getItem(layerId) ?? "{}"
    ) as PersistentLayer;
    let newSQL;
    let newVisible;
    if (persistentLayer) {
      newSQL = persistentLayer.sql;
      newVisible = persistentLayer.visible;
    }
    newSQL = sql ?? newSQL ?? this.buildSQLFromCriterias(layerId, []);
    newVisible = visible ?? newVisible ?? false;

    const toPersistLayer = {
      id: layerId,
      sql: newSQL,
      visible: newVisible,
      version: MapLayers[layerId].version,
    } as PersistentLayer;

    localStorage.setItem(layerId, JSON.stringify(toPersistLayer));
  }

  private async restorePersistentLayer(
    layer: keyof typeof MapLayers
  ): Promise<ScatterplotLayer | PolygonLayer | undefined> {
    const persistedLayer = localStorage.getItem(layer);
    if (!persistedLayer) return;

    const parsedLayer = JSON.parse(persistedLayer) as PersistentLayer;

    if (!parsedLayer.version || parsedLayer.version < MapLayers[layer].version)
      return;
    const query = parsedLayer.sql;
    const data = await this.fetchLayerData(query);

    return this.createLayer(layer, data, parsedLayer.visible);
  }

  private buildSQLFromCriterias(
    mapLayer: keyof typeof MapLayers,
    criterias: FilterCriteria[]
  ): string {
    let query = `SELECT *, ST_AsWkb(geometry) as geom FROM ${MapLayers[mapLayer].tableName}`;
    if (criterias.length > 0) {
      query += " WHERE ";
      for (let i = 0; i < criterias.length; i++) {
        const criteria = criterias[i];
        query += `${criteria.column} ${criteria.operator} ${
          typeof criteria.value === "string"
            ? `'${criteria.value}'`
            : criteria.value
        }`;
        if (i < criterias.length - 1) query += " AND ";
      }
    }

    return query;
  }

  private async fetchLayerData(
    query: string
  ): Promise<[Float64Array[], Uint8Array[], object[]]> {
    const result = await mapRepository.query(query);
    const table = tableToIPC(result);

    const data = result
      .select(
        result.schema.fields
          .map((f) => f.name)
          .filter((name) => !["geom", "geometry", "color"].includes(name))
      )
      .toArray()
      .map((row) => row.toJSON());

    const geom = await dispatchGeomWorker(table).catch((e) => {
      console.error(`Failed to dispatch worker with error: ${e}`);
      return [];
    });
    const color = result
      .getChild("color")
      ?.toArray()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((c: any) => new Uint8Array(c));

    return [geom, color, data] as [Float64Array[], Uint8Array[], object[]];
  }

  private createLayer(
    mapLayer: keyof typeof MapLayers,
    data: [Float64Array[], Uint8Array[], object[]],
    visible: boolean
  ): ScatterplotLayer | PolygonLayer {
    const type = MapLayers[mapLayer].type;
    if (type === "polygon") {
      return this.createPolygonLayer(mapLayer, data, visible);
    } else if (type === "scatterplot") {
      return this.createScatterPlotLayer(mapLayer, data, visible);
    } else {
      throw new Error(`Layer type ${type} is not supported`);
    }
  }

  private createScatterPlotLayer(
    mapLayer: keyof typeof MapLayers,
    data: [Float64Array[], Uint8Array[], object[]],
    visible: boolean
  ): ScatterplotLayer {
    const coords = data[0];
    const colors = data[1];
    const info = data[2];
    const scatterLayer = new ScatterplotLayer({
      id: MapLayers[mapLayer].id,
      data: coords,
      getPosition: (d) => [d[0], d[1]],
      getRadius: MapLayers[mapLayer].radius,
      getFillColor: (_, i) => {
        const color = colors[i.index] || MapLayers[mapLayer].fillColor;
        color[3] = 200; // Set alpha to 200
        return color;
      },
      visible: visible,
      filled: true,
      extruded: false,
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 0, 100],
      onHover: ({ x, y, object, index }) => {
        if (object && typeof x === "number" && typeof y === "number") {
          this.setTooltip({
            data: Object.entries(info[index]).map(
              ([key, value]) => `${key}: ${value}`
            ),
            x,
            y,
          });
        } else {
          this.setTooltip(null);
        }
      },
    });

    return scatterLayer;
  }

  private createPolygonLayer(
    mapLayer: keyof typeof MapLayers,
    data: [Float64Array[], Uint8Array[], object[]],
    visible: boolean
  ): PolygonLayer {
    const coords = data[0];
    const colors = data[1];
    const info = data[2];

    const polygonLayer = new PolygonLayer({
      id: MapLayers[mapLayer].id,
      data: coords,
      getPolygon: (ring) => {
        const positions = [];
        for (let i = 0; i < ring.length; i += 2) {
          positions.push([ring[i], ring[i + 1]]);
        }
        return positions;
      },
      getFillColor: (_, i) => {
        const color = colors[i.index] || MapLayers[mapLayer].fillColor;
        color[3] = 150;
        return color;
      },
      getLineColor: [255, 255, 255, 200],
      getLineWidth: MapLayers[mapLayer].radius,
      stroked: true,
      filled: true,
      extruded: false,
      visible: visible,
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 0, 100],
      onHover: ({ x, y, object, index }) => {
        if (object && typeof x === "number" && typeof y === "number") {
          this.setTooltip({
            data: Object.entries(info[index]).map(
              ([key, value]) => `${key}: ${value}`
            ),
            x,
            y,
          });
        } else {
          this.setTooltip(null);
        }
      },
    });

    return polygonLayer;
  }
}

export const layerService = new LayerService();
