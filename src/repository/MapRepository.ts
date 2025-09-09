import { AsyncDuckDBConnection } from "@duckdb/duckdb-wasm";
import { newDuckDb, initDb } from "./Database";
import { Table } from "apache-arrow";

class MapRepository {
    private connection?: AsyncDuckDBConnection;

    public async init (): Promise<void> {
        try{
            const db = await newDuckDb();
            this.connection = await initDb(db);
        }
        catch(e){
            console.error(`Failed to initialize DuckDB with error: ${e}`);
            throw e;
        }
    }
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public async query (query: string): Promise<Table<any>> {
        try{
            const result = await this.connection!.query(query);
            return result;
        }
        catch(e){
            console.error(`Failed to query DuckDB with error: ${e}`);
            throw e;
        }
    }

    public async queryJson (query: string): Promise<object[]> {
        try{
            const tableResult = await this.connection!.query(query);
            const result = tableResult.toArray().map((row) => row.toJSON());
            return result;
        }
        catch(e){
            console.error(`Failed to query DuckDB with error: ${e}`);
            throw e;
        }
    }
}

const mapRepository = new MapRepository();

export { mapRepository };