const $ = id => document.getElementById(id);
const form = $('order');
const fields = form.elements;
const worker = new Worker('web/worker.js');
let sources, request = 0, expanded = false;
const money = n => (n < 0 ? '−' : '') + '₹' + Math.abs(n).toLocaleString('en-IN');
const bug = () => $('bug').checked;

function display(total, summary, lines = []) {
  $('total').textContent = total;
  $('summary').textContent = summary;
  $('lines').replaceChildren();
  for (const [label, value] of lines) {
    const row = document.createElement('div');
    row.className = 'row';
    row.textContent = label;
    const price = document.createElement('b');
    price.textContent = money(value);
    row.append(price);
    $('lines').append(row);
  }
}

function update() {
  const id = ++request;
  const order = ['weight','destination','speed','value'].map(key => fields[key].value);
  const remoteExpress = order[1] === 'remote' && order[2] === 'express';
  $('hint').textContent = remoteExpress ? 'Remote areas only offer standard delivery.' : '';
  if (!fields.weight.validity.valid) return display('—','Enter a whole weight from 1 to 30,000 g.');
  if (!fields.value.validity.valid || !/^\d+$/.test(order[3])) {
    return display('—','Enter a whole rupee amount of zero or more.');
  }
  if (sources) worker.postMessage({type:'calculate', bug:bug(), id, order});
}

function selectOrder(values) {
  ['weight','destination','speed','value'].forEach((key,i) => fields[key].value = values[i]);
  update();
}

function renderCode() {
  for (const [id, source] of [['original',sources[0]],['current',sources[bug()?2:1]]]) {
    const target = $(id);
    target.replaceChildren();
    const lines = source.trimEnd().split('\n');
    const boundary = lines.findIndex(line => line.includes(' 500:'));
    lines.forEach((line,i) => {
      if (!expanded && Math.abs(i-boundary) > 2) return;
      const row = document.createElement('span');
      const number = document.createElement('i');
      number.textContent = i + 1;
      const code = document.createElement(i === boundary ? 'mark' : 'samp');
      code.textContent = line;
      if (i === boundary && id === 'current' && bug()) code.className = 'changed';
      row.append(number,code);
      target.append(row);
    });
  }
}

function setResult(message, state = '', log = '') {
  $('result').className = state;
  $('result').textContent = message;
  $('details').hidden = !log;
  $('details').textContent = log;
}

function failure() {
  $('status').textContent = 'Python unavailable';
  $('status').className = '';
  $('error').hidden = false;
  $('run').disabled = $('bug').disabled = true;
  display('—', 'Reload to restart Python.');
}

worker.onerror = failure;
worker.onmessage = ({data}) => {
  if (data.type === 'error' || data.error) return failure();
  if (data.type === 'ready') {
    sources = data.result;
    $('status').className = 'ready';
    $('status').textContent = 'Python ready';
    $('run').disabled = $('expand').disabled = false;
    $('bug').disabled = sources[1] === sources[2];
    renderCode();
    update();
  } else if (data.type === 'calculate' && data.id === request) {
    if (!data.result) return display('—', 'Express delivery is unavailable for remote areas.');
    const [total,base,area,extra,discount] = data.result;
    const [weight,dest,speed] = data.order;
    const lines = [['Weight charge',base],['Destination fee',area],['Speed surcharge',extra]];
    if (discount) lines.push(['Free shipping',discount]);
    display(money(total),[weight+' g',dest,speed].join('  ·  '),lines);
  } else if (data.type === 'verify') {
    $('run').disabled = false;
    if (data.bug !== bug()) return;
    const {count,passed,matches,log} = data.result;
    setResult(count+' starter tests '+(passed?'passed':'failed')+'  ·  '+log.trim().split('\n').pop(),
              passed && matches ? 'pass' : 'fail',log);
  }
};

form.oninput = update;
form.onsubmit = event => event.preventDefault();
form.onreset = () => setTimeout(update,0);
document.querySelectorAll('[data-order]').forEach(button => {
  button.onclick = () => selectOrder(button.dataset.order.split(','));
});
$('expand').onclick = () => {
  expanded = !expanded;
  $('expand').setAttribute('aria-expanded',String(expanded));
  $('expand').textContent = expanded ? 'Show boundary only ↑' : 'Show full functions ↓';
  renderCode();
};
$('bug').onchange = () => {
  renderCode();
  selectOrder(['500','local','standard','100']);
  setResult(bug() ? 'The 500 g parcel now costs ₹70. Run checks to see which tests notice.'
                  : 'Original boundary restored. Run checks again.');
};
$('run').onclick = () => {
  $('run').disabled = true;
  setResult('Running tests and comparing orders…');
  worker.postMessage({type:'verify',bug:bug()});
};
