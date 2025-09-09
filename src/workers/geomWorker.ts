import { tableFromIPC } from "apache-arrow";
import { load } from '@loaders.gl/core';
import { WKBLoader } from '@loaders.gl/wkt';
import { BinaryPointGeometry, BinaryPolygonGeometry } from '@loaders.gl/schema';

self.global = self;

export type GeomWorkerInput = {
    table: Uint8Array,
}

export type GeomWorkerOutput = {
    success: boolean,
    error?: unknown,
    coords?: Float64Array[],
}

const wkbToGeom = async (geom: BinaryPointGeometry | BinaryPolygonGeometry): Promise<Float64Array> => {
    return geom.positions.value as Float64Array;
}

self.onmessage = async (event: MessageEvent<GeomWorkerInput>) => {
    const table = tableFromIPC(event.data.table);
    const geoms = table.getChild("geom") || [];

    try {
        const coords: Float64Array[] = [];
        let i = 0;

        for (const geom of geoms) {
            const binaryGeom = await load(geom, WKBLoader, { worker: false });
            // const geomType = binaryGeom.type;

            coords[i++] = await wkbToGeom(binaryGeom as BinaryPointGeometry);
            // if (geomType === 'Point') {
            //     coords[i++] = await wkbToPoint(binaryGeom as BinaryPointGeometry);
            // } else if (geomType === 'Polygon') {
            //     const rings = await wkbToPolygon(binaryGeom as BinaryPolygonGeometry);
            //     for (const ring of rings) {
            //         coords[i++] = ring;
            //     }
            // } else {
            //     throw new Error(`Unsupported geometry type: ${geomType}`);
            // }
        }

        self.postMessage({ success: true, coords } as GeomWorkerOutput);
    } catch (e) {
        self.postMessage({ success: false, error: e } as GeomWorkerOutput);
    }
}
