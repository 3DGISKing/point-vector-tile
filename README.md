# Point Vector Tile

A Cesium-based viewer for point vector tiles.

![Point Vector Tile viewer](./Screenshot_1.png)

## Features

- Displays point data on a Cesium globe.
- Toggle **Depth test against terrain** to control whether points are occluded by terrain. It is off by default.

## Getting started

1. Install dependencies with `yarn install`.
2. Copy `.env.example` to `.env.local` and set `VITE_CESIUM_ION_ACCESS_TOKEN` to your Cesium ion access token.
3. Start the development server with `yarn dev`.

The `VITE_` environment variable is included in the client-side bundle. Restrict the Cesium ion token to the appropriate origins and permissions.

## Build

- `yarn build` creates the production build in `dist`.
- `yarn preview` serves the production build locally.

## Deployment

The Vite base path is configured for `/VectorTilePoints/`. Upload the contents of `dist` to that path so the application and Cesium static assets are served together. If deploying to a different path, update `base` in `vite.config.js`.
