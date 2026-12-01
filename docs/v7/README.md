# Declarative Spec V7 — Documentation

## Purpose

V7 is the next version of the `declarative-spec` catalogue. It retains the V6 entries and introduces `bootstrapHeader`, while providing an isolated sample lab for every top-level specification entry.

## The three layers

| Layer | Location | Responsibility |
|---|---|---|
| Canonical catalogue | `src/v7/spec.json` | The authoritative V7 JSON definitions |
| Isolated usage fixtures | `samples/v7/<entry>/example.json` | One selected catalogue entry per test |
| Browser test harness | `samples/v7/<entry>/index.html` | Loads the fixture and renders its declared DOM |

The copy at `docs/json/v7/spec.json` is published documentation data synchronized from the canonical source.

## Why separate sample folders?

A single large sample page makes it difficult to isolate which definition is being tested. V7 therefore provides one folder per catalogue key. Each sample can be opened independently, edited independently, and compared against the canonical entry.

## Coverage summary

- **91** top-level entries.
- **91** isolated sample folders.
- **30** distinct HTML tag names represented across the catalogue.

The complete directory and tag mapping is available in [`samples/v7/`](../../samples/v7/).

## Run locally

From the repository root:

```bash
npx http-server .
```

Open:

```text
http://localhost:8080/samples/v7/
```

Choose any entry in the catalogue. For example:

```text
http://localhost:8080/samples/v7/bootstrapHeader/
```

An HTTP server is required because each page fetches its sibling `example.json`.

## Interpretation

The V7 JSON is a declarative DOM blueprint, not an executable application. The sample renderer demonstrates how the JSON structure maps to DOM nodes and attributes. It does not invent missing rows, populate runtime data, or implement application-specific event handlers.

For example, a table blueprint can declare table structure while a consuming table engine remains responsible for data iteration, sorting, and interaction. Likewise, a form blueprint declares form elements and attributes while the consuming application owns validation and submission behavior.

## Bootstrap Header

`bootstrapHeader` is a composed header specification based on the Monaco V2 header. Its icons are class-based Bootstrap Icons:

- Brand: `bi bi-bootstrap-fill`
- Home: `bi bi-house`
- Render: `bi bi-table`

The Render link retains `id="renderId"` as an integration hook. The isolated sample uses Bootstrap 5.3.3 and Bootstrap Icons 1.11.3 from jsDelivr.

## Change workflow

1. Edit the canonical entry in `src/v7/spec.json`.
2. Update the corresponding isolated fixture under `samples/v7/<entry>/example.json`.
3. Open that sample in a browser and inspect the rendered DOM.
4. Keep `docs/json/v7/spec.json` synchronized with the canonical catalogue.
5. Update this guide and the sample catalogue if the set of entries changes.
