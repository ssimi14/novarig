const themeBtn = document.getElementById('themeToggle')
themeBtn.addEventListener('click', () => document.body.classList.toggle('light'))

const summary = document.getElementById('summary')
const ids = ['cpu','gpu','ram','ssd']
ids.forEach(id => document.getElementById(id).addEventListener('change', render))
render()

function render(){
  const cfg = Object.fromEntries(ids.map(id => [id, document.getElementById(id).value]))
  summary.innerHTML = `<b>Configuration:</b> CPU ${cfg.cpu} • GPU ${cfg.gpu} • RAM ${cfg.ram} • SSD ${cfg.ssd}`
}
