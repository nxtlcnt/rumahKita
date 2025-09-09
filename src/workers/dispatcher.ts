import GeomWorker from './geomWorker?worker';
import { GeomWorkerInput, GeomWorkerOutput } from './geomWorker';

/**
 * Dispatches a worker to process the given table and return the coordinates of the points
 * @param table The table to process in binary format
 * @returns The coordinates of the points in binary format
 */
export const dispatchGeomWorker = async (table: Uint8Array): Promise<Float64Array[]> => {
    return new Promise((resolve, reject) => {
        const worker = new GeomWorker();

        worker.postMessage({ table } as GeomWorkerInput);

        worker.onmessage = (event) => {
            const { success, coords, error } = event.data as GeomWorkerOutput;
            if (success && coords !== undefined) {
                resolve(coords);
            } else {
                reject(error);
            }
            worker.terminate();
        }

        worker.onerror = (error) => {
            reject(error);
            worker.terminate();
        }
    });
}