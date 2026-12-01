import renderSelected from './render/index.js';

const STORAGE_KEY = 'declarative-spec:monaco:v11:render';
const targetHtmlId = 'dom-render-container';

const readPayload = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch {
        return null;
    }
};

const showError = (error) => {
    const target = document.getElementById(targetHtmlId);
    target.innerHTML = `<div class="alert alert-danger"><strong>Render failed:</strong> ${String(error?.message || error)}</div>`;
};

const renderPayload = (payload) => {
    if (!payload) return;
    try {
        const count = renderSelected({
            spec: payload.spec,
            data: payload.data,
            selectedKey: payload.selectedKey,
            targetHtmlId
        });
        document.getElementById('renderStatus').textContent = `Rendered ${count} instance(s) from “${payload.selectedKey}”.`;
    } catch (error) {
        showError(error);
    }
};

renderPayload(readPayload());

if (typeof BroadcastChannel === 'function') {
    const channel = new BroadcastChannel('declarative-spec:monaco:v11');
    channel.addEventListener('message', (event) => renderPayload(event.data));
}
