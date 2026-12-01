export const populateSpecKeys = (editor) => {
    const selector = document.getElementById('specKey');
    const status = document.getElementById('studioStatus');
    const updateKeys = () => {
        try {
            const spec = JSON.parse(editor.getValue());
            const keys = Object.keys(spec);
            const selected = selector.value;
            selector.replaceChildren(...keys.map((key) => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = key;
                return option;
            }));
            if (keys.includes(selected)) selector.value = selected;
            else if (keys.includes('buildFormField')) selector.value = 'buildFormField';
            else if (keys.length) selector.value = keys[0];
            status.className = 'alert alert-success py-2';
            status.textContent = `${keys.length} top-level specification keys loaded. Dropdown follows the left editor.`;
        } catch (error) {
            selector.replaceChildren(new Option('Invalid spec JSON', ''));
            status.className = 'alert alert-warning py-2';
            status.textContent = `Left editor contains invalid JSON: ${error.message}`;
        }
    };

    updateKeys();
    editor.onDidChangeModelContent(updateKeys);
};
