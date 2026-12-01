const leftUrl = "../../../src/v7/spec.json";

const startFunc = async () => {
    const response = await fetch(leftUrl);
    if (!response.ok) throw new Error(`Unable to load V7 spec: ${response.status}`);
    const jsonText = await response.text();

    const editorLeft = monaco.editor.create(document.getElementById('editor-left'), {
        value: jsonText,
        language: 'json',
        automaticLayout: true,
        minimap: { enabled: true }
    });

    return editorLeft;
};

export default startFunc;
