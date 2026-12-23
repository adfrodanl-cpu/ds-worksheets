const words = [
  ['der Weihnachtsbaum','tree'], ['die Weihnachtskugel','bauble','ялинкова кулька'],
  ['der Stern','star'], ['das Geschenk','gift'], ['schenken','give'],
  ['der Weihnachtsmann','santa'], ['der Keks','cookie','печиво'],
  ['der Lebkuchen','ginger','пряник'], ['die Schokolade','chocolate'],
  ['das Weihnachtsessen','dinner','різдвяна вечеря'], ['die Familie','family'],
  ['die Kerze','candle','свічка'], ['der Schnee','snow','сніг'], ['der Winter','winter'],
  ['feiern','celebrate','святкувати'], ['schmücken','decorate','прикрашати']
];
const matching = [
  ['das Geschenk','подарунок'], ['der Schnee','сніг'], ['die Kerze','свічка'],
  ['schmücken','прикрашати'], ['der Lebkuchen','пряник'], ['feiern','святкувати']
];
const statements = ['Anna feiert Weihnachten allein.','Anna schmückt den Weihnachtsbaum.',
  'Die Familie isst Lebkuchen.','Anna mag Weihnachten nicht.','Die Familie trinkt am Abend Tee.'];
const truth = ['Falsch','Richtig','Richtig','Falsch','Richtig'];
const questions = ['Mit wem feiert Anna Weihnachten?','Wann schmückt sie den Weihnachtsbaum?',
  'Was hängt Anna an den Baum?','Was isst die Familie?','Warum mag Anna Weihnachten?'];
const gaps = ['Anna ___ den Weihnachtsbaum.','Sie feiert mit ihrer ___.',
  'Am Baum hängen Kugeln und Sterne. Das ist der ___.','Anna bekommt ___.','Die Familie isst ___.'];
const gapAnswers = ['schmückt','Familie','Weihnachtsbaum','Geschenke','Kekse'];
const speaking = ['Mit wem feierst du Weihnachten?','Schmückst du einen Weihnachtsbaum?',
  'Was isst du gern an Weihnachten?','Welche Geschenke magst du?','Was macht Weihnachten für dich besonders?'];
const quiz = [
  ['подарунок',['das Geschenk','der Schnee','die Kerze'],'das Geschenk'],
  ['сніг',['die Familie','der Schnee','der Stern'],'der Schnee'],
  ['свічка',['die Kerze','der Keks','das Weihnachtsessen'],'die Kerze'],
  ['пряник',['der Lebkuchen','die Schokolade','der Winter'],'der Lebkuchen'],
  ['прикрашати',['feiern','schenken','schmücken'],'schmücken']
];
const titles = ['Wortschatz','Lesen','Lücken','Sprechen','Quiz'];
const letters = 'STERN';
const storageKey = 'ds-weihnachtsquest-v1';
let state = { entries: {}, done: [false,false,false,false,false], current: 0, quizIndex: 0 };
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (saved && saved.entries && Array.isArray(saved.done) && saved.done.length === 5 && Number.isInteger(saved.current) && saved.current >= 0 && saved.current <= 5) state = saved;
} catch (_) {}
const station = document.getElementById('station');
const actions = document.getElementById('quest-actions');
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const value = key => state.entries[key]?.value || '';
function persist() { try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) {} }
function message(text = '', good = false) { document.querySelectorAll('[data-send-notice]').forEach(notice => { notice.textContent = text; notice.className = 'notice' + (good ? ' good' : ''); }); }
function showThanks() {
  const dialog = document.getElementById('thanks');
  const confetti = dialog.querySelector('.confetti');
  const colors = ['#b75c50','#d9a84e','#538974','#9abfb6'];
  confetti.innerHTML = Array.from({length:36},(_,i) => `<i style="--x:${(i*37)%100}%;--c:${colors[i%4]};--delay:${(i%9)*.08}s"></i>`).join('');
  dialog.showModal();
}
document.getElementById('close-thanks').addEventListener('click', () => document.getElementById('thanks').close());
function field(key, label, kind = 'text', options = []) {
  const attrs = `data-key="${key}" data-label="${escapeHtml(label)}" id="${key}"`;
  let control;
  if (kind === 'select') {
    control = `<select ${attrs}><option value="">Wähle eine Antwort …</option>${options.map(o => `<option value="${escapeHtml(o)}" ${value(key) === o ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('')}</select>`;
  } else if (kind === 'choice') {
    control = `<div class="choices" role="group" aria-label="${escapeHtml(label)}">${options.map(o => `<button type="button" class="choice" data-choice="${key}" data-label="${escapeHtml(label)}" data-option="${escapeHtml(o)}" aria-pressed="${value(key) === o}">${escapeHtml(o)}</button>`).join('')}</div>`;
    return `<div class="field-row" data-row="${key}"><span class="prompt">${escapeHtml(label)}</span>${control}</div>`;
  } else if (kind === 'long') {
    control = `<textarea ${attrs} rows="3" placeholder="Schreibe deine Antwort auf Deutsch …">${escapeHtml(value(key))}</textarea>`;
  } else {
    control = `<input ${attrs} type="text" value="${escapeHtml(value(key))}" autocomplete="off">`;
  }
  return `<div class="field-row" data-row="${key}"><label for="${key}">${escapeHtml(label)}</label>${control}</div>`;
}
function heading(n, title, subtitle) {
  return `<div class="station-kicker">Station ${n} · Buchstabe ${letters[n-1]}</div><h2>${title}</h2><p class="hint">${subtitle}</p>`;
}
function renderStation() {
  if (state.current === 0) {
    station.innerHTML = heading(1,'Die Wörter des Winterdorfs','Lerne die Wörter mit den Bildern. Ordne danach die Wörter den Übersetzungen zu.') +
      `<div class="word-grid">${words.map(([word, art, translation]) => `<div class="word-card"><div class="art-wrap">${artPicture(art)}</div><strong>${word}</strong>${translation ? `<span class="translation" lang="uk">${translation}</span>` : ''}</div>`).join('')}</div>` +
      `<div class="subsection"><h3>Ordne die Wörter zu!</h3>${matching.map(([word],i) => field('match'+i,word,'select',matching.map(x => x[1]).sort((a,b) => a.localeCompare(b,'uk')))).join('')}</div>`;
  } else if (state.current === 1) {
    station.innerHTML = heading(2,'Weihnachten bei Anna','Lies den Text. Entscheide: richtig oder falsch? Beantworte dann die Fragen.') +
      `<div class="reading"><h3>Weihnachten bei Anna</h3><p>Anna liebt Weihnachten. Sie feiert Weihnachten mit ihrer Familie. Am 24. Dezember schmückt sie den Weihnachtsbaum. Sie hängt Kugeln und Sterne an den Baum.</p><p>Ihre Mutter macht das Weihnachtsessen. Es gibt Kartoffeln, Gemüse und Kekse. Anna bekommt Geschenke von ihrer Familie. Am Abend trinken alle Tee und essen Lebkuchen.</p><p>Anna ist glücklich. Sie mag Weihnachten, weil die ganze Familie zusammen ist.</p></div>` +
      `<h3>Richtig oder falsch?</h3>${statements.map((s,i) => field('truth'+i,`${i+1}. ${s}`,'choice',['Richtig','Falsch'])).join('')}` +
      `<div class="subsection"><h3>Beantworte die Fragen</h3><p class="hint" lang="uk">Відповідай повними реченнями німецькою.</p>${questions.map((q,i) => field('read'+i,`${i+1}. ${q}`,'long')).join('')}</div>`;
  } else if (state.current === 2) {
    station.innerHTML = heading(3,'Die Lücken im Brief','Ergänze die Sätze mit den Wörtern aus der Wortliste.') +
      `<p class="bank">Weihnachtsbaum · Geschenke · Familie · Kekse · schmückt</p>${gaps.map((g,i) => field('gap'+i,`${i+1}. ${g}`)).join('')}`;
  } else if (state.current === 3) {
    station.innerHTML = heading(4,'Was machst du an Weihnachten?','Antworte mit ganzen Sätzen. Du kannst Wörter aus der ersten Station verwenden.') +
      `<div class="reading"><h3>Beispiel</h3><p>Ich feiere Weihnachten mit meiner Familie. Wir schmücken den Weihnachtsbaum. Ich esse gern Kekse und bekomme Geschenke.</p></div>${speaking.map((q,i) => field('speak'+i,`${i+1}. ${q}`,'long')).join('')}`;
  } else if (state.current === 4) {
    const i = Number.isInteger(state.quizIndex) && state.quizIndex >= 0 && state.quizIndex < 5 ? state.quizIndex : 0;
    const [translation,options] = quiz[i];
    station.innerHTML = heading(5,'Mein Weihnachtswortschatz','Welches deutsche Wort passt zur Übersetzung? Wähle eine Antwort.') +
      `<p class="hint">Wort <strong>${i+1} von 5</strong></p><div class="word-card"><div class="art-wrap">${artPicture(['gift','snow','candle','ginger','decorate'][i])}</div><strong lang="uk">${translation}</strong></div>` +
      field('quiz'+i,`${i+1}. ${translation}`,'choice',options) +
      `<div class="choices"><button type="button" class="secondary" data-quiz-nav="${i-1}" ${i===0?'disabled':''}>Vorheriges Wort</button><button type="button" class="secondary" data-quiz-nav="${i+1}" ${i===4?'disabled':''}>Nächstes Wort</button></div>`;
  } else {
    station.innerHTML = `<div class="finish"><div class="big-star" aria-hidden="true">★</div><div class="station-kicker">Quest abgeschlossen</div><h2>Der Stern ist zurück!</h2><p>Du hast alle fünf Stationen gelöst. Deine Buchstaben ergeben:</p><div class="letters">${[...letters].map(l => `<span>${l}</span>`).join('')}</div><p>Du kannst deine Antworten jetzt abschicken.</p>${field('student','Dein Name (optional)')}</div>`;
  }
}
function renderNavigation() {
  const count = state.done.filter(Boolean).length;
  document.getElementById('progress-text').textContent = `${count} von 5 Stationen`;
  document.getElementById('progress-bar').style.width = `${count*20}%`;
  document.getElementById('stations').innerHTML = titles.map((title,i) => `<button type="button" class="step ${state.current===i?'active':''} ${state.done[i]?'done':''}" data-step="${i}" ${state.current===i?'aria-current="step"':''}>${state.done[i]?'✓ ':''}${i+1}. ${title}</button>`).join('');
}
function renderActions() {
  if (state.current === 5) {
    actions.innerHTML = `<button class="secondary" type="button" data-action="back">Zurück</button>`;
  } else {
    actions.innerHTML = `<div class="choices"><button class="secondary" type="button" data-step="${state.current-1}" ${state.current===0?'disabled':''}>← Vorherige Station</button><button class="secondary" type="button" data-step="${state.current+1}" ${state.current===4?'disabled':''}>Nächste Station →</button></div><button class="primary" type="button" data-action="check">Station abschließen</button>${state.done.every(Boolean)?'<button class="primary" type="button" data-step="5">Zum Abschluss</button>':''}`;
  }
}
function importLocalDraft() {
  if (location.protocol === 'file:' || !location.hash.startsWith('#draft=')) return;
  try {
    const draft = JSON.parse(decodeURIComponent(location.hash.slice(7)));
    if (!draft.entries || typeof draft.entries !== 'object') throw new Error();
    const entries = {};
    for (const [key, entry] of Object.entries(draft.entries)) {
      if (/^(match|truth|read|gap|speak|quiz)\d+$|^student$/.test(key) && typeof entry?.value === 'string' && typeof entry?.label === 'string') {
        entries[key] = {label:entry.label.slice(0,100),value:entry.value.slice(0,2000)};
      }
    }
    state.entries = {...state.entries, ...entries};
    if (Array.isArray(draft.done) && draft.done.length === 5) state.done = draft.done.map(Boolean);
    if (Number.isInteger(draft.current) && draft.current >= 0 && draft.current <= 5) state.current = draft.current;
    if (Number.isInteger(draft.quizIndex) && draft.quizIndex >= 0 && draft.quizIndex < 5) state.quizIndex = draft.quizIndex;
    persist();
    history.replaceState(null,'',location.pathname + location.search);
    message('Deine Eingaben sind übernommen. Du kannst sie jetzt an Telegram senden.',true);
  } catch (_) { message('Die gespeicherten Eingaben konnten nicht übernommen werden.'); }
}
async function sendAnswers() {
  const answers = Object.fromEntries(Object.values(state.entries).filter(e => e.value.trim()).map(e => [e.label,e.value]));
  if (!Object.keys(answers).length) { message('Schreibe zuerst eine Antwort oder wähle eine Antwort aus.'); return; }
  if (location.protocol === 'file:') {
    const draft = encodeURIComponent(JSON.stringify(state));
    message('Zum Senden öffnet sich die veröffentlichte Seite mit deinen Eingaben.');
    location.href = 'https://ds-worksheets.vercel.app/worksheets/weihnachtsquest/#draft=' + draft;
    return;
  }
  const buttons = [...document.querySelectorAll('[data-action="send"]')];
  buttons.forEach(button => button.disabled = true);
  message('Deine Antworten werden gesendet …');
  try {
    const completed = titles.filter((_,i) => state.done[i]);
    const response = await fetch('/api/telegram-submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:'Weihnachtsquest · Der verschwundene Weihnachtsstern',answers,completed})});
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Senden fehlgeschlagen.');
    message('Deine Antworten wurden gesendet. Vielen Dank!',true);
    showThanks();
  } catch (error) { message(error.message || 'Senden nicht möglich. Bitte versuche es später erneut.'); }
  finally { buttons.forEach(button => button.disabled = false); }
}
function render() { renderStation(); renderNavigation(); renderActions(); }
function go(n) { state.current = n; persist(); render(); message(); station.scrollIntoView({behavior:'smooth',block:'start'}); }
function record(key, label, answer) {
  state.entries[key] = {label, value:answer};
  if (state.current < 5) { state.done[state.current] = false; renderNavigation(); renderActions(); }
  persist();
}
function validate() {
  let expected = [], required = [];
  if (state.current === 0) expected = matching.map((m,i) => ['match'+i,m[1]]);
  if (state.current === 1) { expected = truth.map((t,i) => ['truth'+i,t]); required = questions.map((_,i) => 'read'+i); }
  if (state.current === 2) expected = gapAnswers.map((a,i) => ['gap'+i,a]);
  if (state.current === 3) required = speaking.map((_,i) => 'speak'+i);
  if (state.current === 4) expected = quiz.map((q,i) => ['quiz'+i,q[2]]);
  const normalize = s => s.trim().toLocaleLowerCase('de').replace(/[.!?]+$/,'');
  const wrong = [...expected.filter(([k,a]) => normalize(value(k)) !== normalize(a)).map(([k]) => k), ...required.filter(k => !value(k).trim())];
  if (state.current === 4 && wrong.length) { state.quizIndex = Number(wrong[0].slice(4)); persist(); renderStation(); }
  station.querySelectorAll('[data-row]').forEach(row => row.classList.toggle('incorrect',wrong.includes(row.dataset.row)));
  if (wrong.length) { message('Prüfe die markierten Antworten und ergänze fehlende Felder.'); station.querySelector('.incorrect')?.scrollIntoView({behavior:'smooth',block:'center'}); return false; }
  return true;
}
document.addEventListener('input', event => {
  const el = event.target;
  if (!el.matches('[data-key]')) return;
  record(el.dataset.key,el.dataset.label,el.value);
  el.closest('[data-row]')?.classList.remove('incorrect');
});
document.addEventListener('change', event => {
  const el = event.target;
  if (el.matches('select[data-key]')) { record(el.dataset.key,el.dataset.label,el.value); el.closest('[data-row]')?.classList.remove('incorrect'); }
});
document.addEventListener('click', async event => {
  const quizNav = event.target.closest('[data-quiz-nav]');
  if (quizNav && !quizNav.disabled) { state.quizIndex = Number(quizNav.dataset.quizNav); persist(); renderStation(); message(); return; }
  const choice = event.target.closest('[data-choice]');
  if (choice) {
    record(choice.dataset.choice,choice.dataset.label,choice.dataset.option);
    choice.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',String(b===choice)));
    choice.closest('[data-row]').classList.remove('incorrect'); return;
  }
  const step = event.target.closest('[data-step]');
  if (step && !step.disabled) { go(Number(step.dataset.step)); return; }
  const action = event.target.closest('[data-action]');
  if (!action) return;
  if (action.dataset.action === 'back') { go(Math.max(0,state.current-1)); return; }
  if (action.dataset.action === 'check' && validate()) {
    state.done[state.current] = true;
    const next = state.done.every(Boolean) ? 5 : state.current < 4 ? state.current+1 : state.done.findIndex(d => !d);
    go(next); message('Gut gemacht! Buchstabe gesammelt.',true); return;
  }
  if (action.dataset.action === 'send') {
    await sendAnswers();
  }
});
mountWinterArt();
importLocalDraft();
render();
