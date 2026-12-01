# Declarative Spec Studio · V11

V11 is based on the existing two-editor Monaco implementation in `docs/monaco/v10`. It keeps the V10 module separation (Monaco left/right loaders, header bindings/actions, state, and output page) and adds a dynamic specification-key selector.

## What it does

- Left Monaco loads the complete canonical `src/v7/spec.json`.
- Right Monaco loads `data/data.json`.
- The dropdown is populated from the top-level keys in the current left-editor JSON. Editing the left JSON refreshes the dropdown.
- Render validates both editors, selects only the chosen top-level specification, and opens `output.html`.
- If the right-side data is an array, the selected template is prepared and rendered once per record. `${fieldName}` placeholders in string values are replaced from each record (dot paths such as `${product.name}` are supported).
- DOM construction is delegated to the existing `json-to-dom` V42 browser module, using the same `render({ jsonSpec, targetHtmlId, appendPosition, showLog })` contract already used by the repository's V7 Monaco preview.

## Run locally

From the repository root, start a static server, for example:

```bash
npx http-server .
```

Open:

```text
http://localhost:8080/docs/monaco/v11/
```

Do not open `index.html` directly with `file://`; the sample loads JSON using `fetch()` and uses ES modules.

## Try it

1. Open the left editor and inspect the full V7 spec.
2. Choose `buildFormField` in the dropdown.
3. The right editor starts with three records containing `columnName`, `label`, and `placeholder`.
4. Click **Render**. The output page receives the selected key and data and renders one prepared field template per record.
5. Edit the right-side records or select another top-level key and render again.

## Data/template contract

The V7 catalogue is a collection of DOM blueprints. It does not itself define a universal data-loop instruction for every key. V11's sample loop is deliberately at the Studio boundary: it repeats the selected blueprint for each data record and resolves `${...}` string tokens before passing each resulting DOM blueprint to `json-to-dom`. It does not claim that every catalogue entry has a data-binding contract or that empty structural slots (for example, an empty table body) are automatically populated with table rows.

The selected key is dynamic; no V7 key names are hardcoded in the dropdown.
