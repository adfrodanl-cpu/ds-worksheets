const situations = [
  'Du möchtest Weihnachten einmal anders feiern. Du suchst eine Veranstaltung, bei der du neue Leute kennenlernen und gemeinsam mit anderen kochen kannst.',
  'Deine Freundin liebt Weihnachtsmärkte, aber sie möchte nicht stundenlang draußen in der Kälte stehen. Ihr sucht eine Veranstaltung in einem warmen Raum.',
  'Du möchtest in der Adventszeit etwas Gutes tun. Du suchst eine Möglichkeit, ältere Menschen zu unterstützen, hast aber nur am Wochenende Zeit.',
  'Du möchtest mit deiner Familie einen Weihnachtsbaum kaufen. Wichtig ist dir, dass der Baum aus der Region kommt und du ihn selbst auswählen kannst.',
  'Du hast keine Lust, an Weihnachten viel Geld für Geschenke auszugeben. Du suchst eine Veranstaltung, bei der man gebrauchte Dinge tauschen kann.'
];
const ads = [
  ['Gemeinsam statt allein','Du hast keine Lust, Weihnachten allein zu verbringen? Am 20. Dezember veranstalten wir einen internationalen Kochabend. Jede Person bringt ein Gericht aus ihrem Heimatland mit. Gemeinsam essen, lachen und neue Menschen kennenlernen! Anmeldung erforderlich.','Ort: Nachbarschaftshaus Mitte · Beginn: 17 Uhr'],
  ['Weihnachtszauber im Gewächshaus','Lichterketten, Weihnachtsmusik und der Duft von Zimt – und das alles im Warmen! Unser kleiner Weihnachtsmarkt findet in einem großen Gewächshaus statt. Es gibt Kunsthandwerk, heiße Getränke und regionale Spezialitäten.','Vom 18. bis 22. Dezember · Eintritt frei'],
  ['Zeit schenken','Unser Besuchsdienst sucht freiwillige Helferinnen und Helfer, die ältere Menschen in der Adventszeit besuchen, mit ihnen spazieren gehen oder gemeinsam Plätzchen backen. Besonders freuen wir uns über Unterstützung am Samstag und Sonntag.','Keine Vorkenntnisse nötig · Anmeldung telefonisch'],
  ['Der Weihnachtsbaum vom Bauernhof','Kaufen Sie Ihren Weihnachtsbaum direkt beim Erzeuger! Unsere Tannen stammen aus nachhaltigem Anbau in der Region. Sie können Ihren Baum selbst aussuchen und auf Wunsch frisch schneiden lassen. Für Kinder gibt es einen kleinen Streichelzoo.','Familienbetrieb · Geöffnet täglich bis zum 23. Dezember'],
  ['Schenken ohne Kaufen','Bücher, Spiele, Dekoration oder gut erhaltene Kleidung: Bei unserer weihnachtlichen Tauschbörse finden Dinge ein neues Zuhause. Bringen Sie maximal fünf saubere und funktionierende Gegenstände mit und nehmen Sie dafür andere Dinge mit. Geld wird nicht benötigt.','21. Dezember · Stadtteilzentrum · 11–16 Uhr'],
  ['Weihnachtsmenü für zu Hause','Sie möchten an den Feiertagen nicht stundenlang in der Küche stehen? Wir bereiten traditionelle und vegetarische Weihnachtsmenüs vor. Bestellungen sind bis zum 19. Dezember möglich. Lieferung am Heiligabend gegen Aufpreis.','Menüs ab 25 Euro pro Person'],
  ['Winterwanderung mit Fackeln','Erleben Sie die Natur in der Winterzeit! Unsere geführte Wanderung führt durch den nahe gelegenen Wald. Unterwegs erfahren Sie mehr über heimische Tiere und Pflanzen. Zum Abschluss gibt es heißen Tee am Lagerfeuer.','22. Dezember · Festes Schuhwerk erforderlich'],
  ['Weihnachtsdeko selbst gemacht','In unserem Kreativkurs basteln Erwachsene und Kinder gemeinsam nachhaltige Weihnachtsdekoration aus Papier, Holz und Naturmaterialien. Alle Materialien sind im Preis enthalten. Der Kurs eignet sich auch für Anfänger.','Dauer: 2 Stunden · Anmeldung online']
];
const groups = {
  2: [
    ['Warum war Weihnachten für die Autorin bzw. den Autor später oft stressig?','Die Familie wollte Weihnachten nicht mehr zusammen feiern.','Die Person wollte alle Traditionen beibehalten, obwohl sie wenig Zeit hatte.','Die Person musste jedes Jahr in eine andere Stadt reisen.'],
    ['Was passierte vor drei Jahren?','Die Familie sagte das Weihnachtsessen vollständig ab.','Die Autorin bzw. der Autor musste am Heiligabend arbeiten.','Die Familie änderte ihre Pläne, weil die Schwester nicht kommen konnte.'],
    ['Was machte das Weihnachtsfest damals besonders schön?','Die Familie verbrachte Zeit miteinander, ohne alles perfekt organisieren zu müssen.','Die Autorin bzw. der Autor bekam besonders viele Geschenke.','Alle ursprünglich geplanten Aktivitäten fanden doch statt.'],
    ['Wie feiert die Familie heute Weihnachten?','Sie hält unbedingt an allen alten Traditionen fest.','Sie plant gemeinsam und entscheidet, was wirklich wichtig ist.','Sie fährt jedes Jahr in den Urlaub.'],
    ['Was möchte die Autorin bzw. der Autor mit dem Text ausdrücken?','Weihnachten sollte grundsätzlich ohne Geschenke gefeiert werden.','Traditionen sind nur für Kinder wichtig.','Entscheidend ist die gemeinsame Zeit, nicht ein perfekter Ablauf.']
  ],
  3: [
    ['Als Kind glaubte die Autorin bzw. der Autor, dass Weihnachten auch später immer ähnlich ablaufen würde.','Richtig','Falsch'],
    ['Die Autorin bzw. der Autor hatte früher Schwierigkeiten, rechtzeitig Geschenke zu kaufen.','Richtig','Falsch'],
    ['Nach der Absage der Schwester versuchte die Familie, das ursprüngliche Programm trotzdem vollständig durchzuführen.','Richtig','Falsch'],
    ['Heute findet die Familie, dass man sich zu Weihnachten unbedingt etwas schenken muss.','Richtig','Falsch'],
    ['Die Autorin bzw. der Autor ist der Meinung, dass Traditionen Menschen verbinden können, aber nicht unverändert bleiben müssen.','Richtig','Falsch']
  ],
  4: [
    ['an etwas festhalten','Ich wollte an unseren Familientraditionen festhalten.','etwas unbedingt behalten und nicht aufgeben','etwas vergessen','etwas neu erfinden'],
    ['der Wendepunkt','Der Wendepunkt kam vor drei Jahren.','das Ende einer Veranstaltung','ein Moment, ab dem sich etwas verändert','ein besonders schwieriger Feiertag'],
    ['erschöpft','Ich war so erschöpft, dass ich das Essen kaum genießen konnte.','sehr müde und ohne viel Energie','sehr zufrieden','besonders aufgeregt'],
    ['flexibel bleiben','Heute versuche ich, flexibel zu bleiben.','immer genau nach Plan handeln','sich an neue Situationen anpassen können','alle Aufgaben allein erledigen'],
    ['im Gegenteil','Ich möchte damit nicht sagen, dass Traditionen unwichtig sind. Im Gegenteil ...','das stimmt genau andersherum','deshalb','zumindest']
  ]
};
const solutions = {1:['A','B','C','D','E'],2:['b','c','a','b','c'],3:['Richtig','Richtig','Falsch','Falsch','Richtig'],4:['a','b','a','b','a']};
const letters = 'ABCDEFGH';
const storageKey = 'ds-weihnachten-deutschland-v1';
let state = {matches:{},choices:{},checked:{},name:''};
let selected = null;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (saved && saved.matches && saved.choices && saved.checked) state = saved;
} catch (_) {}
function save() { try { localStorage.setItem(storageKey,JSON.stringify(state)); } catch (_) {} }
function invalidate(part) { delete state.checked[part]; save(); }
const board = document.getElementById('board');
function matchStatus(i) {
  const match = state.matches[i];
  return match === '-' ? 'Keine passende Anzeige' : match ? `Verbunden mit ${match}` : 'Noch nicht verbunden';
}
function renderBoard() {
  document.getElementById('situations').innerHTML = situations.map((s,i) => {
    const match = state.matches[i];
    const checked = state.checked[1] ? (match===solutions[1][i]?'correct':'incorrect') : '';
    return `<div class="tile ${match && match!=='-'?'linked':''} ${checked} ${selected?.type==='s' && selected.id===i?'selected':''}" data-situation="${i}" style="--link:${linkColors[i]}"><button type="button" class="card-pick" data-pick="s" data-id="${i}" aria-pressed="${selected?.type==='s' && selected.id===i}"><span class="card-title"><span class="badge">${i+1}</span> Situation ${i+1}</span><span class="card-body">${s}</span><span class="link-status">${matchStatus(i)}</span></button><button type="button" class="no-match" data-none="${i}" aria-pressed="${match==='-'}">Keine passende Anzeige</button></div>`;
  }).join('');
  document.getElementById('ads').innerHTML = ads.map(([title,body,meta],i) => {
    const letter = letters[i];
    const owner = situations.findIndex((_,n) => state.matches[n]===letter);
    return `<div class="tile ad ${owner>=0?'linked':''} ${selected?.type==='a' && selected.id===letter?'selected':''}" data-ad="${letter}" ${owner>=0?`style="--link:${linkColors[owner]}"`:''} draggable="true"><button type="button" class="card-pick" data-pick="a" data-id="${letter}" aria-pressed="${selected?.type==='a' && selected.id===letter}"><span class="card-title"><span class="badge">${letter}</span> ${title}</span><span class="card-body">${body}</span><span class="card-meta">${meta}</span>${owner>=0?`<span class="link-status">Verbunden mit Situation ${owner+1}</span>`:''}</button></div>`;
  }).join('');
  drawLines();
}
const linkColors = ['#347b92','#ad6750','#527f61','#8a69a2','#a2792e'];
function drawLines() {
  const svg = document.getElementById('connections');
  const base = board.getBoundingClientRect();
  svg.setAttribute('viewBox',`0 0 ${base.width} ${base.height}`);
  svg.innerHTML = situations.map((_,i) => {
    const letter = state.matches[i];
    if (!letter || letter==='-') return '';
    const a = board.querySelector(`[data-situation="${i}"]`)?.getBoundingClientRect();
    const b = board.querySelector(`[data-ad="${letter}"]`)?.getBoundingClientRect();
    if (!a || !b) return '';
    const sx=a.right-base.left, sy=a.top+a.height/2-base.top, ex=b.left-base.left, ey=b.top+b.height/2-base.top;
    const lane = sx+(ex-sx)*(.28+i*.105);
    return `<path d="M${sx} ${sy} C${sx+10} ${sy} ${lane} ${sy} ${lane} ${sy+Math.sign(ey-sy)*Math.min(9,Math.abs(ey-sy)/2)} L${lane} ${ey-Math.sign(ey-sy)*Math.min(9,Math.abs(ey-sy)/2)} Q${lane} ${ey} ${ex} ${ey}" stroke="${linkColors[i]}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="${sx}" cy="${sy}" r="4" fill="${linkColors[i]}"/><circle cx="${ex}" cy="${ey}" r="4" fill="${linkColors[i]}"/>`;
  }).join('');
}
function connect(i,letter) {
  for (const key of Object.keys(state.matches)) if (state.matches[key]===letter && Number(key)!==i) delete state.matches[key];
  state.matches[i] = letter;
  selected = null;
  invalidate(1); renderBoard();
  document.getElementById('feedback1').textContent = '';
}
board.addEventListener('click',event => {
  const none = event.target.closest('[data-none]');
  if (none) { connect(Number(none.dataset.none),'-'); return; }
  const pick = event.target.closest('[data-pick]');
  if (!pick) return;
  const type=pick.dataset.pick, id=type==='s'?Number(pick.dataset.id):pick.dataset.id;
  if (selected && selected.type!==type) { connect(type==='s'?id:selected.id,type==='a'?id:selected.id); return; }
  selected = selected && selected.type===type && selected.id===id ? null : {type,id};
  const keyboard = event.detail===0;
  renderBoard();
  if (keyboard) board.querySelector(`[data-pick="${type}"][data-id="${id}"]`)?.focus({preventScroll:true});
});
board.addEventListener('dragstart',event => {
  const ad = event.target.closest('[data-ad]');
  if (!ad) return;
  event.dataTransfer.setData('text/plain',ad.dataset.ad);
  event.dataTransfer.effectAllowed='link';
});
board.addEventListener('dragover',event => { if (event.target.closest('[data-situation]')) { event.preventDefault(); event.dataTransfer.dropEffect='link'; } });
board.addEventListener('drop',event => {
  const target=event.target.closest('[data-situation]');
  const letter=event.dataTransfer.getData('text/plain');
  if (target && letter.length===1 && letters.includes(letter)) { event.preventDefault(); connect(Number(target.dataset.situation),letter); }
});
document.getElementById('reset-matches').addEventListener('click',() => { state.matches={}; selected=null; invalidate(1); renderBoard(); document.getElementById('feedback1').textContent=''; });

function renderQuestions(part) {
  document.getElementById('questions'+part).innerHTML = groups[part].map(([title,...options],i) => {
    const n=(part-2)*5+6+i, key=String(n);
    const example = part===4 ? options.shift() : '';
    const values = part===3 ? options : options.map((_,j) => 'abc'[j]);
    return `<fieldset class="question" data-question="${key}"><legend>${n}. ${title}</legend>${example?`<p class="example">${example}</p>`:''}${options.map((o,j) => `<label class="option"><input type="radio" name="q${key}" value="${values[j]}" data-part="${part}" data-q="${key}" ${state.choices[key]===values[j]?'checked':''}><span>${part===3?'':values[j]+') '}${o}</span></label>`).join('')}</fieldset>`;
  }).join('');
}
document.addEventListener('change',event => {
  const input=event.target.closest('[data-q]');
  if (!input) return;
  state.choices[input.dataset.q]=input.value;
  invalidate(input.dataset.part);
  input.closest('.question').classList.remove('correct','incorrect');
  document.getElementById('feedback'+input.dataset.part).textContent='';
});
function checkPart(part) {
  const answers=part===1?situations.map((_,i)=>state.matches[i]):solutions[part].map((_,i)=>state.choices[(part-2)*5+6+i]);
  const count=answers.filter((a,i)=>a===solutions[part][i]).length;
  state.checked[part]=true; save();
  if (part===1) renderBoard();
  else answers.forEach((a,i)=>{
    const row=document.querySelector(`[data-question="${(part-2)*5+6+i}"]`);
    row.classList.remove('correct','incorrect');
    row.classList.add(a===solutions[part][i]?'correct':'incorrect');
  });
  const feedback=document.getElementById('feedback'+part);
  feedback.textContent=`${count} von 5 richtig. ${count===5?'Sehr gut!':'Prüfen Sie die markierten Antworten noch einmal.'}`;
  feedback.classList.toggle('error',count!==5);
}
document.querySelectorAll('[data-check]').forEach(button=>button.addEventListener('click',()=>checkPart(Number(button.dataset.check))));
const nameInput=document.getElementById('student');
nameInput.value=state.name || '';
nameInput.addEventListener('input',()=>{ state.name=nameInput.value; save(); });
document.getElementById('send').addEventListener('click',async event=>{
  const button=event.currentTarget, status=document.getElementById('send-status');
  const answers={};
  if (state.name?.trim()) answers['Name']=state.name.trim();
  situations.forEach((_,i)=>{if(state.matches[i]) answers[`Situation ${i+1}`]=state.matches[i]==='-'?'Keine passende Anzeige':`Anzeige ${state.matches[i]}`;});
  for (const [number,answer] of Object.entries(state.choices)) if(answer) answers[`Aufgabe ${number}`]=answer;
  if (!Object.keys(answers).some(k=>k!=='Name')) { status.textContent='Bitte beantworten Sie zuerst eine Aufgabe.'; return; }
  button.disabled=true; status.textContent='Antworten werden gesendet …';
  try {
    const response=await fetch('/api/telegram-submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:'Lesen · Weihnachten in Deutschland',answers})});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error || 'Senden fehlgeschlagen.');
    status.textContent='Vielen Dank! Ihre Antworten wurden gesendet.';
  } catch(error) { status.textContent=error.message || 'Senden nicht möglich.'; }
  finally { button.disabled=false; }
});
const snow=document.getElementById('snow');
for(let i=0;i<52;i++) {
  const flake=document.createElement('i'); flake.className='flake';
  flake.style.cssText=`--x:${(i*37.73)%100}%;--size:${2+(i%5)}px;--opacity:${.35+(i%4)*.13};--duration:${11+(i%9)}s;--delay:-${(i*2.71)%19}s;--wind:${(i%2?1:-1)*(15+i%35)}px`;
  snow.appendChild(flake);
}
renderBoard();
[2,3,4].forEach(renderQuestions);
Object.keys(state.checked).filter(part=>state.checked[part]).forEach(part=>checkPart(Number(part)));
window.addEventListener('resize',drawLines);
if (typeof ResizeObserver!=='undefined') new ResizeObserver(drawLines).observe(board);
document.fonts?.ready.then(drawLines);
