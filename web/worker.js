// Run the lab in an isolated browser filesystem. Only the in-memory copy changes.
async function start() {
  const base = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
  importScripts(base + 'pyodide.js');
  const py = await loadPyodide({indexURL: base});
  const files = ['shipping/__init__.py', 'shipping/fees.py', 'shipping/original_fees.py',
                 'tests/__init__.py', 'tests/test_fees.py', 'check.py', 'web/demo.py'];
  py.FS.mkdir('shipping');
  py.FS.mkdir('tests');
  py.FS.mkdir('web');
  await Promise.all(files.map(async path => {
    const response = await fetch('../' + path, {cache: 'no-cache'});
    if (!response.ok) throw Error(path);
    py.FS.writeFile(path, await response.text());
  }));
  py.runPython("import sys; sys.path.insert(0, '.'); from web.demo import calculate, verify, sources");
  const call = (name, ...args) => {
    const fn = py.globals.get(name);
    try { return JSON.parse(fn(...args)); } finally { fn.destroy(); }
  };
  onmessage = ({data}) => {
    try {
      const result = data.type === 'verify' ? call('verify', data.bug)
        : call('calculate', data.bug, ...data.order);
      postMessage({...data, result});
    } catch (e) {
      console.error(e);
      postMessage({...data, error: true});
    }
  };
  postMessage({type:'ready', result:call('sources')});
}
start().catch(error => {
  console.error(error);
  postMessage({type:'error'});
});
