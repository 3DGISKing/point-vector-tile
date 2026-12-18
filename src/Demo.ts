import { Cesium3DTileset, Cesium3DTileStyle, createWorldTerrainAsync, Ion, Viewer } from "cesium";

class Demo {
    constructor() {
        const accessToken = import.meta.env.VITE_CESIUM_ION_ACCESS_TOKEN;

        if (!accessToken) {
            throw new Error("Missing VITE_CESIUM_ION_ACCESS_TOKEN environment variable");
        }
        Ion.defaultAccessToken = accessToken;

        const viewer = new Viewer("cesiumContainer", {});
        const depthTestCheckbox = document.querySelector<HTMLInputElement>("#depthTestCheckbox");

        if (!depthTestCheckbox) {
            throw new Error("Missing depth test checkbox");
        }

        viewer.scene.globe.depthTestAgainstTerrain = depthTestCheckbox.checked;
        depthTestCheckbox.addEventListener("change", () => {
            viewer.scene.globe.depthTestAgainstTerrain = depthTestCheckbox.checked;
        });

        (window as any).viewer = viewer;

        void createWorldTerrainAsync({
            requestWaterMask: true,
            requestVertexNormals: true
        }).then((terrainProvider) => {
            viewer.scene.terrainProvider = terrainProvider;
            console.log("terrain loaded");
        });

        const tilesetPromise = Cesium3DTileset.fromIonAssetId(6264276);

        tilesetPromise
            .then((tileset) => {
                tileset.style = new Cesium3DTileStyle({
                    color: 'color("#ffd166")',
                    pointSize: 10,
                    pointOutlineColor: 'color("#7a3e00")',
                    pointOutlineWidth: 2
                });

                viewer.scene.primitives.add(tileset);
                viewer.zoomTo(tileset);
                console.log("tileset loaded");
            })
            .catch((error) => {
                console.error("Error loading tileset:", error);
            });
    }
}

export default Demo;
