/* eslint-disable import/no-extraneous-dependencies */

import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

const cesiumSource = "node_modules/cesium/Build/Cesium";
const cesiumBaseUrl = "cesiumStatic";
const base = "/VectorTilePoints/";

export default defineConfig({
    base,
    define: {
        CESIUM_BASE_URL: JSON.stringify(`${base}${cesiumBaseUrl}/`)
    },
    plugins: [
        viteStaticCopy({
            targets: [
                { src: `${cesiumSource}/ThirdParty`, dest: cesiumBaseUrl },
                { src: `${cesiumSource}/Workers`, dest: cesiumBaseUrl },
                { src: `${cesiumSource}/Assets`, dest: cesiumBaseUrl },
                { src: `${cesiumSource}/Widgets`, dest: cesiumBaseUrl }
            ]
        })
    ],
    build: {
        outDir: "dist",
        emptyOutDir: true
    }
});
