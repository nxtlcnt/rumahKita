export const MapStyle = {
    LIGHT: 'https://basemap.mapid.io/styles/light/style.json?key='+import.meta.env.VITE_MAPID_BASEMAP_KEY,
    DARK: 'https://basemap.mapid.io/styles/dark/style.json?key='+import.meta.env.VITE_MAPID_BASEMAP_KEY,
    STREET_MAPID: 'https://basemap.mapid.io/styles/street-2d-building/style.json?key='+import.meta.env.VITE_MAPID_BASEMAP_KEY,
    STREET_MAPTILER: 'https://api.maptiler.com/maps/streets-v2/style.json?key='+import.meta.env.VITE_MAPTILER_BASEMAP_KEY,
} as const;

export type LayerConfig = {
    id: string,
    tableName: string,
    fileName: string,
    version: number,
    type: 'scatterplot' | 'polygon',
    radius: number,
    fillColor: [number, number, number, number],
}

// const parseLayerColor = (layerColor: string): [number, number, number, number] => {
//     const res = String(layerColor).split(",").map((x) => parseInt(x));
//     if (res.length != 4) throw new Error;
//     return res as [number, number, number, number];
// }

export const MapLayers = {
    KERAWANAN_BANJIR: {
        id: "kerawanan_banjir",
        tableName: 'TingkatKerawananBanjir.parquet',
        fileName: 'TingkatKerawananBanjirv7.parquet',
        version: 7,
        type: 'polygon',
        radius: 50,
        fillColor: [255,0,0,100],
    },
    HARGA_PREDIKSI: {
        id: "harga_prediksi",
        tableName: 'HargaPrediksi.parquet',
        fileName: 'HargaTanah.parquet',
        version: 8,
        type: 'polygon',
        radius: 50,
        fillColor: [0,0,255,100],
    },
    REKOMENDASI_KAWASAN_PEMUKIMAN: {
        id: "rekomendasi_kawasan_pemukiman",
        tableName: 'RekomendasiKawasanPemukiman.parquet',
        fileName: 'Rekomendasi.parquet',
        version: 1,
        type: 'polygon',
        radius: 50,
        fillColor: [0,0,255,100],
    },
    KEPADATAN_PENDUDUK: {
        id: "kepadatan_penduduk",
        tableName: 'KepadatanPenduduk.parquet',
        fileName: 'kepadatanpenduduk.parquet',
        version: 3,
        type: 'polygon',
        radius: 50,
        fillColor: [0,0,255,100],
    },
    GAJI: {
        id: "gaji",
        tableName: 'Gaji.parquet',
        fileName: 'gaji.parquet',
        version: 1,
        type: 'polygon',
        radius: 50,
        fillColor: [0,0,255,100],
    },
    SEKOLAH: {
        id: "sekolah",
        tableName: 'Sekolah.parquet',
        fileName: 'Sekolah.parquet',
        version: 1,
        type: 'scatterplot',
        radius: 200,
        fillColor: [0,0,255,100],
    },
    TRANSPORTASI_UMUM: {
        id: "transportasi_umum",
        tableName: 'TransportasiUmum.parquet',
        fileName: 'Transum.parquet',
        version: 1,
        type: 'scatterplot',
        radius: 100,
        fillColor: [0,0,255,100],
    },
    KANTOR_PEMERINTAH: {
        id: "kantor_pemerintah",
        tableName: 'KantorPemerintah.parquet',
        fileName: 'kantorpemerintahan.parquet',
        version: 1,
        type: 'scatterplot',
        radius: 200,
        fillColor: [0,0,255,100],
    },
    PASAR: {
        id: "pasar",
        tableName: 'Pasar.parquet',
        fileName: 'pasar.parquet',
        version: 1,
        type: 'scatterplot',
        radius: 200,
        fillColor: [0,0,255,100],
    },
    RUMAH_SAKIT: {
        id: "rumah_sakit",
        tableName: 'RumahSakit.parquet',
        fileName: 'rumahsakit.parquet',
        version: 1,
        type: 'scatterplot',
        radius: 200,
        fillColor: [0,0,255,100],
    },
} as const satisfies Record<string, LayerConfig>;