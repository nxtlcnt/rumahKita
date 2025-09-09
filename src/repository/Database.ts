import * as duckdb from "@duckdb/duckdb-wasm";
import { MapLayers } from "../config";

const JSDELIVR_BUNDLES = duckdb.getJsDelivrBundles();

const newDuckDb = async (): Promise<duckdb.AsyncDuckDB> => {
  try {
    // Select a bundle based on browser checks
    const bundle = await duckdb.selectBundle(JSDELIVR_BUNDLES);
    const worker_url = URL.createObjectURL(
      new Blob([`importScripts("${bundle.mainWorker!}");`], {
        type: "text/javascript",
      })
    );
    // Instantiate the asynchronus version of DuckDB-wasm
    const worker = new Worker(worker_url);
    const logger = new duckdb.ConsoleLogger();
    const db = new duckdb.AsyncDuckDB(logger, worker);
    await db.instantiate(bundle.mainModule, bundle.pthreadWorker);

    const conn = await db.connect();
    await conn.query("INSTALL spatial; LOAD spatial;");

    console.log("DuckDB is ready!");

    return db;
  } catch (e) {
    console.error(`Failed to setup DuckDB with error: ${e}`);
    throw e;
  }
};

const initDb = async (
  db: duckdb.AsyncDuckDB
): Promise<duckdb.AsyncDuckDBConnection> => {
  const connection = await db.connect();

  const parquets = Object.values(MapLayers).map((layer) => [
    layer.tableName,
    layer.fileName,
  ]);
  for (const parquet of parquets) {
    const response = await fetch("/data/" + parquet[1]);
    const buffer = await response.arrayBuffer();

    await db.registerFileBuffer(parquet[0], new Uint8Array(buffer));
    console.log(`Registered file ${parquet}`);
    console.log(
      (await connection.query(`SELECT * FROM ${parquet[0]} LIMIT 5;`))
        .toArray()
        .map((row) => row.toJSON())
    );
  }

  // await connection.query(`
  //     CREATE TABLE IF NOT EXISTS train_station (id INTEGER PRIMARY KEY, name VARCHAR, geometry GEOMETRY);
  //     INSERT INTO train_station VALUES (1, 'Stasiun Gambir', ST_POINT(-6.176575966383592, 106.83034788898091));
  //     INSERT INTO train_station VALUES (2, 'Stasiun Gondangdia', ST_POINT(-6.185879598235088, 106.83231244005033));
  //     INSERT INTO train_station VALUES (3, 'Stasiun Manggarai', ST_POINT(-6.209965231923569, 106.85018570401405));`);

  // await connection.query("COPY train_station TO 'train_station.parquet' (FORMAT PARQUET);");

  console.log("parquet file created in memory");
  return connection;
};

export { newDuckDb, initDb };
