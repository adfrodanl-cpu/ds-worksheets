const lex = christmasVocabulary;
const lexStorage = 'ds-christmas-vocabulary-v1';
const stages = ['Знайомство','З’єднання','Картинки','Речення'];
const panel = document.getElementById('vocab-panel');
const feedback = document.getElementById('vocab-feedback');
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ids = lex.map((_,i)=>i);
function shuffle(items) {
  const copy=[...items];
  for(let i=copy.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [copy[i],copy[j]]=[copy[j],copy[i]]; }
  return copy;
}
function newPractice() {
  const order=shuffle(ids), pictureOrder=shuffle(ids), sentenceOrder=shuffle(ids);
  const groups=[];
  for(let i=0;i<order.length;i+=4) groups.push({de:order.slice(i,i+4),uk:shuffle(order.slice(i,i+4))});
  const choiceIds=sentenceOrder.slice(0,4), options={};
  choiceIds.forEach(id=>{ options[id]=shuffle([id,...shuffle(ids.filter(n=>n!==id)).slice(0,2)]); });
  const exercise=queue=>({queue,passed:[],attempts:{},drafts:{},pending:null});
  return {stage:0,unlocked:0,groups,round:0,pairs:[],pairPick:null,pairErrors:0,
    picture:exercise(pictureOrder),sentence:exercise(sentenceOrder),choiceIds,options,
    history:[],own:'',ownId:0,name:'',sent:false};
}
let practice;
try { practice=JSON.parse(localStorage.getItem(lexStorage) || 'null'); } catch (_) {}
if(!practice || !Array.isArray(practice.groups) || !practice.picture || !practice.sentence) practice=newPractice();
for(const kind of ['picture','sentence']) practice[kind].drafts ||= {};
function savePractice() { try { localStorage.setItem(lexStorage,JSON.stringify(practice)); } catch (_) {} }
function say(text='',good=false) { feedback.textContent=text; feedback.className='notice'+(good?' good':''); }
function speakWord(id) {
  if(!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) { say('Озвучення недоступне в цьому браузері.'); return; }
  const speech=new SpeechSynthesisUtterance(lex[id].word);
  speech.lang='de-DE'; speech.rate=.85;
  const voice=window.speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase()==='de-de');
  if(voice) speech.voice=voice;
  speech.onerror=()=>say('Не вдалося відтворити вимову. Спробуйте ще раз.');
  window.speechSynthesis.cancel(); window.speechSynthesis.speak(speech);
}
function primary(action,label) { return `<button type="button" class="vocab-primary" data-action="${action}">${label}</button>`; }
function buttons(content) { return `<div class="vocab-buttons">${content}</div>`; }
function heading(title,description) { return `<h2 tabindex="-1">${title}</h2><p class="intro-text">${description}</p>`; }
function navigate(stage,scroll=true) {
  practice.stage=stage; savePractice(); render(); say();
  if(scroll) { panel.scrollIntoView({behavior:'smooth',block:'start'}); panel.querySelector('h2')?.focus({preventScroll:true}); }
}
function unlock(stage) { practice.unlocked=Math.max(practice.unlocked,stage); navigate(stage); }
function renderNav() {
  document.getElementById('vocab-stage-label').textContent=practice.stage<4?`Етап ${practice.stage+1} із 4`:'Підсумок';
  const count=practice.stage===0?`${lex.length} слів`:practice.stage===1?`${practice.pairs.length} із ${lex.length} пар`:
    practice.stage===2?`${practice.picture.passed.length} із ${lex.length} слів`:
    practice.stage===3?`${practice.sentence.passed.length} із ${lex.length} речень`:'Власне речення';
  document.getElementById('vocab-count').textContent=count;
  const fraction=(practice.pairs.length+practice.picture.passed.length+practice.sentence.passed.length)/(3*lex.length);
  document.getElementById('vocab-bar').style.width=`${fraction*100}%`;
  document.getElementById('vocab-nav').innerHTML=stages.map((name,i)=>`<button class="vocab-tab" type="button" data-stage="${i}" ${practice.stage===i?'aria-current="step"':''}>${i+1}. ${name}</button>`).join('')+
    `<button class="vocab-tab" type="button" data-stage="4" ${practice.stage===4?'aria-current="step"':''}>Власне речення</button>`;
  document.getElementById('vocab-bottom-nav').innerHTML=
    (practice.stage>0?`<button class="vocab-secondary" type="button" data-stage="${practice.stage-1}">← Попередній етап</button>`:'')+
    (practice.stage<4?`<button class="vocab-primary" type="button" data-stage="${practice.stage+1}">Наступний етап →</button>`:'');
}
function renderStudy() {
  panel.innerHTML=heading('Познайомся зі словами','Розглянь картки та прослухай німецьку вимову. На наступних етапах підказок стане менше.')+
    `<div class="study-grid">${lex.map((w,i)=>`<article class="study-card"><div class="art-wrap">${artPicture(w.art)}</div><strong lang="de">${esc(w.word)}</strong><span class="uk">${esc(w.uk)}</span><button class="audio-btn" type="button" data-audio="${i}" aria-label="Прослухати ${esc(w.word)}">▶ Слухати</button></article>`).join('')}</div>`+
    buttons(primary('start-match','До з’єднання слів →'));
}
function renderMatch() {
  if(practice.pairs.length===lex.length) {
    panel.innerHTML=heading('Усі пари з’єднано','Тепер спробуй згадати німецькі слова лише за картинками.')+buttons(primary('start-picture','До картинок →')); return;
  }
  const group=practice.groups[practice.round];
  const column=(list,lang)=>`<div class="pair-column"><h3>${lang==='de'?'Німецькою':'Українською'}</h3>${list.map(id=>{
    const matched=practice.pairs.includes(id), picked=practice.pairPick===id && lang==='de';
    return `<button type="button" class="pair-btn ${matched?'matched':''}" data-pair="${lang}" data-id="${id}" aria-pressed="${picked}" ${matched?'disabled':''}>${matched?'✓ ':''}${esc(lang==='de'?lex[id].word:lex[id].uk)}</button>`;
  }).join('')}</div>`;
  panel.innerHTML=heading('З’єднай слово з перекладом',`Група ${practice.round+1} із ${practice.groups.length}. Обери німецьке слово, а потім його переклад.`)+
    `<div class="pair-board">${column(group.de,'de')}${column(group.uk,'uk')}</div>`+
    buttons(`<button type="button" class="vocab-secondary" data-group="${practice.round-1}" ${practice.round===0?'disabled':''}>← Група</button><button type="button" class="vocab-secondary" data-group="${practice.round+1}" ${practice.round===practice.groups.length-1?'disabled':''}>Група →</button>`);
}
function normalize(s) {
  return String(s).trim().toLocaleLowerCase('de').replace(/[.!?]+$/,'').replace(/ae/g,'ä').replace(/oe/g,'ö').replace(/ue/g,'ü').replace(/ß/g,'ss');
}
function renderExercise(kind) {
  const exercise=practice[kind], picture=kind==='picture';
  if(exercise.passed.length===lex.length && !exercise.pending) {
    panel.innerHTML=heading(picture?'Картинки завершено':'Речення завершено',picture?'Ти згадав усі слова. Далі використай їх у реченнях.':'Тепер склади власне речення з одним зі слів.')+
      buttons(primary(picture?'start-sentence':'start-finish',picture?'До речень →':'До власного речення →')); return;
  }
  const id=exercise.pending?.id ?? exercise.queue[0], word=lex[id];
  const pending=exercise.pending;
  const choose=!picture && practice.choiceIds.includes(id) && !exercise.attempts[id];
  const [before,after='']=word.sentence.split('…');
  const sentence=pending?.correct ? `${esc(before)}<mark class="filled-word">${esc(word.answer)}</mark>${esc(after)}` : esc(word.sentence);
  const content=picture?`<div class="art-wrap" role="img" aria-label="Картинка для пригадування">${artPicture(word.art)}</div>`:
    `<p class="sentence ${pending?.correct?'sentence-correct':''}" lang="de">${sentence}</p>`;
  let controls='';
  if(pending) {
    controls=`<div class="result-box ${pending.correct?'':'wrong'}" tabindex="-1"><strong ${pending.correct?'lang="de"':''}>${pending.correct?'✓ Gut gemacht!':'Спробуємо ще раз пізніше.'}</strong><br><span lang="de">${esc(word.word)}</span> · ${esc(word.uk)}</div>`+
      buttons(`<button type="button" class="vocab-secondary" data-audio="${id}">▶ Слухати</button>${primary('next-item','Далі →')}`);
  } else if(choose) {
    controls=`<div class="answer-options">${practice.options[id].map(n=>`<button type="button" class="vocab-secondary" data-answer="${n}">${esc(lex[n].answer)}</button>`).join('')}</div>`;
  } else {
    controls=`<form class="answer-form" id="lex-answer"><label class="sr-only" for="answer-word">Німецьке слово</label><input id="answer-word" name="answer" value="${esc(exercise.drafts[id] || '')}" placeholder="Введи слово німецькою" autocomplete="off" autocapitalize="off" spellcheck="false" required><button class="vocab-primary vocab-submit" type="submit">Перевірити</button></form>`;
  }
  if(!pending && exercise.queue.length>1) controls+=buttons('<button type="button" class="vocab-secondary" data-action="previous-word">← Інше завдання</button><button type="button" class="vocab-secondary" data-action="skip-word">Наступне завдання →</button>');
  panel.innerHTML=heading(picture?'Згадай слово за картинкою':'Доповни речення',picture?'Розглянь картинку й введи німецьке слово. Для іменників можеш додати артикль.':choose?'Обери слово, яке підходить до пропуску.':'Введи пропущене слово самостійно.')+
    `<div class="exercise-card"><p class="hint">Опрацьовано ${exercise.passed.length} із ${lex.length}</p>${content}${controls}</div>`;
}
function renderFinish() {
  panel.innerHTML=heading('Власне речення','Обери слово й напиши з ним своє речення німецькою.')+
    `<p class="hint">З’єднано ${practice.pairs.length} із ${lex.length} пар · Згадано ${practice.picture.passed.length} із ${lex.length} слів · Доповнено ${practice.sentence.passed.length} із ${lex.length} речень.</p>`+
    `<label for="own-word">Слово</label><select id="own-word" class="own-sentence">${lex.map((w,i)=>`<option value="${i}" ${i===Number(practice.ownId)?'selected':''}>${esc(w.word)}</option>`).join('')}</select>`+
    `<label for="own-text">Твоє речення</label><textarea id="own-text" class="own-sentence" placeholder="Schreibe einen Satz auf Deutsch …">${esc(practice.own)}</textarea>`+
    `<label for="own-name">Ім’я (необов’язково)</label><input class="own-sentence" id="own-name" value="${esc(practice.name)}" placeholder="Ім’я">`+
    `<p id="own-praise" class="result-box" lang="de" ${practice.ownConfirmed?'':'hidden'}>Gut gemacht!</p>`+
    buttons('<button type="button" class="vocab-secondary" data-action="confirm-own">Готово</button>'+primary('send','Надіслати відповіді'))+
    `<p class="vocab-finish">${practice.sent?'Відповіді надіслано.':''}</p>`+
    buttons('<button type="button" class="vocab-secondary" data-action="restart">Почати нове повторення</button>');
}
function render() {
  renderNav();
  if(practice.stage===0) renderStudy();
  else if(practice.stage===1) renderMatch();
  else if(practice.stage===2) renderExercise('picture');
  else if(practice.stage===3) renderExercise('sentence');
  else renderFinish();
}
function submitExercise(answer) {
  const kind=practice.stage===2?'picture':'sentence', exercise=practice[kind], id=exercise.queue[0];
  if(id===undefined || exercise.pending) return;
  const word=lex[id], accepted=kind==='picture'?[word.word,word.answer]:[word.answer];
  const correct=accepted.some(a=>normalize(a)===normalize(answer));
  exercise.attempts[id]=(exercise.attempts[id]||0)+1;
  exercise.pending={id,correct};
  practice.history.push({stage:kind,id,answer:String(answer).slice(0,200),correct});
  savePractice(); render(); panel.querySelector('.result-box')?.focus({preventScroll:true});
  say(correct?'Правильно!':'Переглянь слово. Воно повернеться до повторення.',correct);
}
function advanceExercise() {
  const exercise=practice.stage===2?practice.picture:practice.sentence;
  if(!exercise.pending) return;
  const {id,correct}=exercise.pending;
  exercise.queue=exercise.queue.filter(n=>n!==id);
  if(correct) { if(!exercise.passed.includes(id)) exercise.passed.push(id); }
  else {
    exercise.passed=exercise.passed.filter(n=>n!==id);
    if(exercise.queue.length<2) {
      const review=exercise.passed.filter(n=>n!==id && !exercise.queue.includes(n)).slice(0,2-exercise.queue.length);
      exercise.queue.push(...review);
    }
    exercise.queue.push(id);
  }
  exercise.pending=null; savePractice(); render(); say();
}
async function sendPractice(button) {
  if(!practice.own.trim()) { say('Спочатку напиши власне речення.'); return; }
  button.disabled=true; say('Надсилаємо відповіді…');
  const answers={'Власне речення':practice.own,'Обране слово':lex[practice.ownId].word,
    'З’єднані пари':`${practice.pairs.length} із ${lex.length}`,'Помилки під час з’єднання':String(practice.pairErrors)};
  if(practice.name.trim()) answers['Ім’я']=practice.name.trim();
  const attempts={};
  for(const item of practice.history) {
    const key=`${item.stage} · ${lex[item.id].word}`;
    const entry=attempts[key] || {count:0,wrong:0,last:''};
    entry.count++; entry.last=item.answer; if(!item.correct) entry.wrong++;
    attempts[key]=entry;
  }
  for(const [key,entry] of Object.entries(attempts)) answers[key]=`Остання відповідь: ${entry.last} · Спроб: ${entry.count}, помилок: ${entry.wrong}`;
  try {
    const response=await fetch('/api/telegram-submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:'Weihnachtsquest · Вивчення лексики',answers})});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error || 'Не вдалося надіслати.');
    practice.sent=true; practice.ownConfirmed=true; savePractice(); render(); say('Gut gemacht! Відповіді надіслано.',true);
  } catch(error) { say(error.message || 'Не вдалося надіслати.'); }
  finally { button.disabled=false; }
}
document.addEventListener('click',event=>{
  const audio=event.target.closest('[data-audio]');
  if(audio) { speakWord(Number(audio.dataset.audio)); return; }
  const tab=event.target.closest('[data-stage]');
  if(tab && !tab.disabled) { navigate(Number(tab.dataset.stage)); return; }
  const group=event.target.closest('[data-group]');
  if(group && !group.disabled) { practice.round=Number(group.dataset.group); practice.pairPick=null; savePractice(); renderMatch(); say(); return; }
  const pair=event.target.closest('[data-pair]');
  if(pair && !pair.disabled) {
    const id=Number(pair.dataset.id);
    if(pair.dataset.pair==='de') { practice.pairPick=id; say(); }
    else if(practice.pairPick===null) { say('Спочатку обери німецьке слово.'); return; }
    else if(practice.pairPick===id) { practice.pairs.push(id); practice.pairPick=null; say('Правильна пара!',true); }
    else { practice.pairErrors++; say('Ця пара не збігається. Спробуй інший переклад.'); }
    savePractice(); renderMatch(); renderNav();
    if(event.detail===0) {
      const next=panel.querySelector(`[data-pair="${pair.dataset.pair}"][data-id="${id}"]:not(:disabled)`) || panel.querySelector('[data-pair]:not(:disabled), [data-action]');
      next?.focus({preventScroll:true});
    }
    return;
  }
  const answer=event.target.closest('[data-answer]');
  if(answer) { submitExercise(lex[Number(answer.dataset.answer)].answer); return; }
  const action=event.target.closest('[data-action]');
  if(!action) return;
  switch(action.dataset.action) {
    case 'start-match': unlock(1); break;
    case 'skip-word': {
      const exercise=practice.stage===2?practice.picture:practice.sentence;
      if(!exercise.pending && exercise.queue.length>1) { exercise.queue.push(exercise.queue.shift()); savePractice(); render(); say(); }
      break;
    }
    case 'previous-word': {
      const exercise=practice.stage===2?practice.picture:practice.sentence;
      if(!exercise.pending && exercise.queue.length>1) { exercise.queue.unshift(exercise.queue.pop()); savePractice(); render(); say(); }
      break;
    }
    case 'start-picture': unlock(2); break;
    case 'start-sentence': unlock(3); break;
    case 'start-finish': unlock(4); break;
    case 'next-item': advanceExercise(); break;
    case 'send': sendPractice(action); break;
    case 'confirm-own':
      if(!practice.own.trim()) { say('Спочатку напиши власне речення.'); break; }
      practice.ownConfirmed=true; savePractice(); renderFinish(); say(); break;
    case 'restart':
      if(confirm('Почати нове повторення? Поточний прогрес буде очищено.')) { practice=newPractice(); savePractice(); navigate(0); }
      break;
  }
});
document.addEventListener('submit',event=>{
  if(event.target.id==='lex-answer') { event.preventDefault(); const answer=event.target.elements.answer.value.trim(); if(answer) submitExercise(answer); }
});
document.addEventListener('input',event=>{
  if(event.target.id==='answer-word' && (practice.stage===2 || practice.stage===3)) {
    const exercise=practice.stage===2?practice.picture:practice.sentence;
    exercise.drafts[exercise.queue[0]]=event.target.value; savePractice();
  }
  if(event.target.id==='own-text') {
    practice.own=event.target.value; practice.sent=false; practice.ownConfirmed=false;
    const praise=document.getElementById('own-praise'); if(praise) praise.hidden=true;
    savePractice();
  }
  if(event.target.id==='own-name') { practice.name=event.target.value; savePractice(); }
});
document.addEventListener('change',event=>{
  if(event.target.id==='own-word') { practice.ownId=Number(event.target.value); practice.sent=false; savePractice(); }
});
mountWinterArt();
render();
