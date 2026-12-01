# Bootstrap Header — V7

This sample demonstrates the `bootstrapHeader` entry added in `src/v7/spec.json`.

## Run

Serve this folder with any local static HTTP server (the sample uses `fetch`, so do not open it as a `file://` URL), then open `index.html`.

## What it demonstrates

- Bootstrap 5 layout and navigation classes.
- Bootstrap Icons loaded from the official jsDelivr CDN stylesheet.
- Icons represented as ordinary `<i>` elements with `bi` classes; there is no inline SVG in the spec.
- The original `renderId` is retained as the Render link's interaction hook.
- The header DOM is built from `bootstrap-header.json` by a small sample-only JSON-to-DOM function.

The sample-only builder is a minimal demonstration harness, not a replacement for the project's JSON-to-DOM renderer.
