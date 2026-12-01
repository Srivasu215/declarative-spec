# buildFormFieldNative_datetime_local — V7 sample

This folder tests the `buildFormFieldNative_datetime_local` entry from [`src/v7/spec.json`](../../../src/v7/spec.json).

## Files

- `example.json` — isolated sample input containing this specification entry.
- `index.html` — browser preview that loads `example.json`, applies sample interpolation values, and renders the resulting DOM.

## Run

From the repository root, start any static HTTP server. For example:

```bash
npx http-server .
```

Then open:

```text
http://localhost:8080/samples/v7/buildFormFieldNative_datetime_local/
```

Do not open `index.html` using `file://`; the page uses `fetch()` to load its JSON file.

## Scope

This is a usage/visualization sample for the JSON structure. It does not execute application-specific behaviors such as table sorting, form submission, or event bindings.
