# Form V5 — Native HTML input samples

This sample set documents 22 native HTML input types and the attributes applicable to each type. Column objects supply `type` and the relevant attributes from outside.

- [All 22 types](index.html)
- [Employee onboarding](scenarios/employee-onboarding/index.html)
- [Garment product setup](scenarios/garment-product/index.html)
- [Sports registration](scenarios/sports-registration/index.html)
- [Attribute applicability matrix](attribute-matrix.json)
- [Source V5 spec](../../../src/v5/spec.json)

The examples are documentation/specification samples. They do not change the current Form instruction or automatically execute the new template keys. Attribute applicability is based on the WHATWG HTML Living Standard: https://html.spec.whatwg.org/multipage/input.html

The applicability matrix distinguishes standard attributes from experimental attributes (`alpha`, `colorspace`, and `switch`) and calls out Boolean-attribute handling. References: [WHATWG HTML](https://html.spec.whatwg.org/multipage/input.html) and [MDN input reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input).

Each input-type folder contains `example.json` plus `attribute-variations.json` where separate examples are needed to demonstrate all applicable attributes without combining semantically incompatible states (for example, `readonly` and `required`).
