# Declarative Spec V7 — Sample Lab

This directory contains a browser-testable sample for **every top-level entry** in `src/v7/spec.json`.

## What this demonstrates

V7 is a catalogue of declarative DOM blueprints. Each entry describes an element or a composed element tree using serializable JSON. The samples make those definitions inspectable and testable without requiring a framework.

- `src/v7/spec.json` is the canonical V7 specification catalogue.
- `samples/v7/<spec-name>/example.json` is an isolated input fixture for one catalogue entry.
- `samples/v7/<spec-name>/index.html` loads that fixture with `fetch()`, creates the DOM nodes, and displays both the result and source JSON.
- `samples/v7/<spec-name>/README.md` explains how to run that individual test.

The sample fixture is intentionally separate from the canonical catalogue. It lets a developer experiment with one entry without editing `src/v7/spec.json`.

## Run the sample lab

From the repository root:

```bash
npx http-server .
```

Open `http://localhost:8080/samples/v7/` and choose a specification entry.

Alternatively, open an individual sample, for example:

```text
http://localhost:8080/samples/v7/bootstrapHeader/
```

Use any static HTTP server. Do not open the pages directly with `file://`, because browsers block the JSON `fetch()` in that context.

## Folder contract

Every sample folder has the same simple contract:

```text
samples/v7/<spec-name>/
├── example.json
├── index.html
└── README.md
```

`example.json` wraps the exact selected V7 entry under its original key:

```json
{
  "button": {
    "tagName": "button",
    "textContent": "..."
  }
}
```

The preview resolves demonstration interpolation tokens such as `${columnName}` using small sample values. It does not mutate the JSON fixture.

## Coverage

- 91 top-level specification entries have individual sample folders.
- 30 distinct HTML tag names occur across the V7 catalogue.
- Composite entries (tables, forms, cards, accordions, lists, menus, and the Bootstrap header) are tested as complete declared trees.
- Primitive/template entries are rendered as the DOM fragment they define; empty `children` arrays remain empty rather than being populated with invented application data.

## Important boundary

These samples validate and visualize the **declared DOM structure**. They do not implement application behavior that is outside the spec itself, such as sorting, submitting forms, populating dynamic rows, or wiring event handlers. Those responsibilities remain with the consuming renderer/application.

## Bootstrap assets

Samples load Bootstrap CSS 5.3.3 and Bootstrap Icons 1.11.3 from jsDelivr. The `bootstrapHeader` entry uses class-based icons rather than inline SVG.
