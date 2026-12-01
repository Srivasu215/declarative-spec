import { getEditors } from '../state.js';
import { publishRender } from '../render/publish.js';

export const actions = {
    renderAction: (event) => {
        event.preventDefault();
        const { editorLeft, editorRight } = getEditors();
        const selectedKey = document.getElementById('specKey').value;

        try {
            const spec = JSON.parse(editorLeft.getValue());
            const data = JSON.parse(editorRight.getValue());
            if (!selectedKey || !Object.hasOwn(spec, selectedKey)) {
                throw new Error('Select a valid specification key.');
            }
            publishRender({ spec, data, selectedKey });
            window.open('./output.html', '_blank', 'noopener,noreferrer');
            setStatus(`Sent “${selectedKey}” and sample data to the output page.`, 'success');
        } catch (error) {
            setStatus(error?.message || String(error), 'danger');
        }
    }
};

const setStatus = (message, type) => {
    const status = document.getElementById('studioStatus');
    status.className = `alert alert-${type} py-2`;
    status.textContent = message;
};

export default actions;
