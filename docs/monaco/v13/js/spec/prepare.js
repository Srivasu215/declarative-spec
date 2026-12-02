const resolveValue = (path, record) => {
    const value = path.split('.').reduce((current, key) => current?.[key], record);
    return value === undefined || value === null ? '' : String(value);
};

const prepareNode = (node, record) => {
    if (Array.isArray(node)) return node.map((item) => prepareNode(item, record));
    if (typeof node === 'string') {
        return node.replace(/\$\{([^}]+)\}/g, (_match, path) => resolveValue(path.trim(), record));
    }
    if (!node || typeof node !== 'object') return node;

    return Object.fromEntries(Object.entries(node).map(([key, value]) => [key, prepareNode(value, record)]));
};

const prepareSpec = (template, data) => {
    const records = Array.isArray(data) ? data : [data ?? {}];
    return records.map((record) => prepareNode(structuredClone(template), record));
};

export default prepareSpec;
