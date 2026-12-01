import startFunc from './monaco/index.js';
import headerStart from './header/index.js';
import { setEditors } from './state.js';
import { populateSpecKeys } from './spec/keys.js';

const init = async () => {
    const editors = await startFunc();
    setEditors(editors);
    populateSpecKeys(editors.editorLeft);
    headerStart();
};

init().catch((error) => {
    const status = document.getElementById('studioStatus');
    status.className = 'alert alert-danger py-2';
    status.textContent = error?.message || String(error);
});
