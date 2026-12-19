// Calendar arithmetic uses local day boundaries, including across DST transitions.
const reviewGaps = [1, 3, 7, 14, 30];
const reviewLimit = 4;
const reviewCards = lessons.flatMap(lesson => lesson.questions.map((q, index) =>
  ({ key: lesson.id + '-' + index, lesson, q })));
const byId = id => lessons.find(l => l.id === id);
const trackName = l => tracks.find(t => t.id === l.track).name;
function localDay(date = new Date()) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}
const dateLabel = day => new Date(day * 86400000).toLocaleDateString('en-US',
  {weekday:'short', month:'short', day:'numeric', timeZone:'UTC'});
const newStudy = () => ({ focus:'mixed', cards:{}, missed:{}, started:'' });
function restoreStudy(data) {
  const merged={...fresh(),...data};
  if(!data.study && !data.completed[data.lastLesson] && data.lastLesson!=='c1')
    merged.study.started=data.lastLesson;
  return merged;
}
function validStudy(s) {
  if (s === undefined) return true; // Original v1 backup.
  const map = o => o && typeof o === 'object' && !Array.isArray(o);
  return !!(s && (s.focus === 'mixed' || tracks.some(t=>t.id===s.focus))
    && (s.started === '' || byId(s.started)) && map(s.cards) && map(s.missed)
    && Object.entries(s.missed).every(([k,v])=>v===true && reviewCards.some(c=>c.key===k))
    && Object.entries(s.cards).every(([k,r])=>reviewCards.some(c=>c.key===k) && r
      && Number.isInteger(r.stage) && r.stage>=0 && r.stage<reviewGaps.length
      && Number.isInteger(r.day) && Math.abs(r.day)<1000000));
}
function reviewInfo(card) {
  const record = state.study.cards[card.key];
  const learned = state.completed[card.lesson.id];
  if (!learned) return null;
  const base = record ? record.day : localDay(new Date(learned));
  return {...card, due:base + reviewGaps[record?.stage || 0],
    last:record?.day, weak:record ? record.stage===0 : !!state.study.missed[card.key]};
}
function scheduled(day = localDay()) {
  const all = reviewCards.map(reviewInfo).filter(Boolean);
  const reviewed = all.filter(c=>c.last===day);
  const due = all.filter(c=>c.due<=day && c.last!==day)
    .sort((a,b)=>Number(b.weak)-Number(a.weak) || a.due-b.due);
  const queue = due.slice(0, Math.max(0,reviewLimit-reviewed.length));
  const future = all.filter(c=>c.due>day).map(c=>c.due);
  return {reviewed,queue,remaining:due.length-queue.length, next:due.length>queue.length ? day+1 : Math.min(...future)};
}
function gradeReview(key, choice, day = localDay()) {
  const card = scheduled(day).queue.find(c=>c.key===key);
  if (!card || !Number.isInteger(choice) || !card.q[1][choice]) return null;
  const correct = choice === card.q[2];
  const prior = state.study.cards[key]?.stage || 0;
  const stage = correct ? Math.min(prior+1,reviewGaps.length-1) : 0;
  state.study.cards[key] = {stage,day};
  delete state.study.missed[key];
  return {correct, next:day+reviewGaps[stage],card};
}
function recordQuiz(l,data,score) {
  l.questions.forEach((q,i)=>{
    if(data.get('q'+i)===String(q[2])) return;
    const key = l.id+'-'+i;
    if(!state.completed[l.id]) state.study.missed[key]=true;
    else state.study.cards[key]={stage:0,day:localDay()};
  });
  if(score===2 && !state.completed[l.id]) state.completed[l.id]=new Date().toISOString();
}
function dayPlan(day=localDay()) {
  const completed = lessons.filter(l=>state.completed[l.id]);
  const today = completed.filter(l=>localDay(new Date(state.completed[l.id]))===day);
  const open = lessons.filter(l=>!state.completed[l.id]);
  const focus = state.study.focus;
  const pool = open.some(l=>l.track===focus) ? open.filter(l=>l.track===focus) : open;
  const started = l=>l.id===state.study.started || !!state.notes[l.id]?.trim() ||
    Object.hasOwn(state.attempts,l.id);
  const resume = pool.find(l=>l.id===state.study.started) || pool.find(started);
  // Rotate through the paths with the fewest completed lessons, preserving curriculum order.
  const ordered = tracks.map(t=>t.id).sort((a,b)=>completedFor(a)-completedFor(b));
  const available = ordered.flatMap(id=>pool.filter(l=>l.track===id));
  const first = resume || available[0];
  const second = available.find(l=>l.track!==first?.track) || available.find(l=>l!==first);
  const mondayIndex = (new Date(day*86400000).getUTCDay()+6)%7;
  const quota = state.goal>7 && mondayIndex<state.goal-7 ? 2 : 1;
  const picks = [first,second].filter(Boolean).slice(0,Math.max(0,quota-today.length));
  const reviews = scheduled(day);
  const finished = today.length+reviews.reviewed.length;
  const left = picks.length+reviews.queue.length;
  const minutes = picks.reduce((sum,l)=>sum+l.minutes,0)+reviews.queue.length;
  return {day,today,picks,reviews,finished,left,minutes,resume,quota};
}
function todayPanel(){
  const {day,today,picks,reviews,finished,left,minutes,resume}=dayPlan();
  const total=finished+left;
  const firstCard=reviews.queue[0];
  const current=firstCard?.lesson || picks[0];
  const heading=left?'Today’s study plan':finished?'Daily plan complete':'You’re caught up';
  const doneText=done()===lessons.length?'All lessons complete.':'Your next lesson will be ready tomorrow.';
  const summary=left ? [picks.length && picks.length+' lesson'+(picks.length===1?'':'s'),
    reviews.queue.length && reviews.queue.length+' review'+(reviews.queue.length===1?'':'s'),
    'About '+minutes+' min left'].filter(Boolean).join(' · ') : doneText;
  const reviewGroup=reviews.queue.length+reviews.reviewed.length;
  return `<section class="daily" data-day="${day}" aria-label="Daily study plan">
    <div class="day-head">
      <div><div class="eyebrow">${dateLabel(day)}</div><h1>${heading}</h1>
      <p>${summary}</p></div>
      <div class="day-ring" style="--filled:${total?100*finished/total:100}%"><span><b>${total?finished+' / '+total:'✓'}</b>done</span></div>
    </div>
    <div class="day-body">
      ${reviewGroup?`<div class="day-item">
        <span class="step-icon recall" aria-hidden="true">${firstCard?'↻':'✓'}</span>
        <div><div class="eyebrow">Recall · ${reviews.reviewed.length} of ${reviewGroup} answered</div>
        <h2>${firstCard?firstCard.lesson.title:'Reviews complete'}</h2>
        <p>${firstCard?(firstCard.weak?'Missed previously':'Due for review')+' · '+trackName(firstCard.lesson):'Your next reviews are scheduled.'}</p></div>
        ${firstCard?`<a class="btn" href="#review/${firstCard.key}">${reviews.reviewed.length?'Continue review':'Start review'}</a>`:''}
      </div>`:''}
      ${today.map(l=>`<div class="day-item"><span class="step-icon">✓</span><div><div class="eyebrow">Lesson complete</div><h2>${l.title}</h2><p>${trackName(l)} · ${levelOf(l)}</p></div></div>`).join('')}
      ${picks.map(l=>`<div class="day-item"><span class="step-icon" aria-hidden="true">${tracks.find(t=>t.id===l.track).symbol}</span>
       <div><div class="eyebrow">${l===resume?'In progress':'New lesson'} · ${l.minutes} min</div>
       <h2>${l.title}</h2><p>${trackName(l)} · ${levelOf(l)}</p></div>
       <a class="btn ${firstCard||l!==current?'secondary':''}" href="#lesson/${l.id}">${l===resume?'Resume lesson':'Start lesson'}</a></div>`).join('')}
      ${labBanner()}<div class="day-foot">
       <p>${reviews.remaining ? 'More due reviews will carry over to tomorrow.' : !firstCard && Number.isFinite(reviews.next) ? 'Next review · '+dateLabel(reviews.next) : !reviewGroup ? 'Your first review will appear the day after you finish a lesson.' : 'Missed questions come first.'}</p>
       ${!left && done()<lessons.length?'<a class="source-link" href="#learn">Study ahead</a>':''}
      </div>
      <details class="day-options"><summary>Plan settings · ${state.study.focus==='mixed'?'All paths':tracks.find(t=>t.id===state.study.focus).name}</summary>
       <label for="focus" class="field">Prioritize new lessons in</label>
       <select id="focus">${[{id:'mixed',name:'All paths'},...tracks].map(t=>`<option value="${t.id}" ${state.study.focus===t.id?'selected':''}>${t.name}</option>`).join('')}</select>
       <p>Finish a lesson each day at your own pace. Unfinished work carries forward. All paths favors subjects with fewer completed lessons. A chosen path takes priority until you finish it.</p>
       <p>Your <a href="#progress" class="source-link">weekly goal</a> is ${state.goal} lessons. Daily lessons are optional beyond that goal. Goals of eight or nine add a second lesson on Monday or on Monday and Tuesday.</p>
       <p>Optional labs give you three decisions based on simulated evidence. Missed decisions return the next day. Labs count separately from lessons and reviews.</p>
       <p>Review up to four questions a day across all paths. A correct answer extends the gap from one day to 3, 7, 14 and then 30 days. A miss brings the question back tomorrow. The plan resets at local midnight.</p>
      </details>
    </div>
  </section>`;
}
function reviewPage(key){
  const plan=scheduled();
  const card=plan.queue.find(c=>c.key===key);
  if(!card) return `<section class="panel"><h1>${plan.queue.length?'Your queue has changed':'Reviews complete'}</h1><a class="btn" href="#home">View daily plan</a></section>`;
  const {lesson:l,q}=card;
  return `<div class="reading"><a class="back" href="#home">Today’s study plan</a>
    <div class="eyebrow">${trackName(l)} · Review ${plan.reviewed.length+1} of ${plan.reviewed.length+plan.queue.length}</div>
    <h1>${l.title}</h1>
    <form class="panel" id="recall" data-key="${key}">
      <fieldset><legend>${q[0]}</legend>
      ${q[1].map((option,i)=>`<label class="option"><input type="radio" required value="${i}" name="recall">${option}</label>`).join('')}</fieldset>
      <button class="btn" type="submit">Check answer</button>
    </form><div id="recall-result" role="status" tabindex="-1"></div>
    <a class="source-link" href="#lesson/${l.id}">Revisit lesson</a></div>`;
}
function bindStudy(){
  const select=document.querySelector('#focus');
  if(select)select.onchange=()=>{
    state.study.focus=select.value;
    save();
    render();
    document.querySelector('.day-options').open=true;
    document.querySelector('#focus').focus();
  };
  const form=document.querySelector('#recall');
  if(form)form.onsubmit=e=>{
    e.preventDefault();
    const answer=new FormData(form).get('recall');
    if(answer===null || form.hidden)return;
    const result=gradeReview(form.dataset.key,Number(answer));
    if(!result){render();return}
    save();
    const {correct,next,card:{q}}=result;
    const following=scheduled().queue[0];
    form.hidden=true;
    const out=document.querySelector('#recall-result');
    out.innerHTML=`<div class="panel"><div class="eyebrow">${correct?'Correct':'Review again tomorrow'}</div>
      <h2>${q[1][q[2]]}</h2><p>${q[3]}</p><p>Next review · ${dateLabel(next)}</p>
      <a class="btn" href="${following?'#review/'+following.key:'#home'}">${following?'Next question':'Back to daily plan'}</a></div>`;
    out.focus();
  };
}
function refreshToday(){
  const panel=document.querySelector('[data-day]');
  if(panel && Number(panel.dataset.day)!==localDay())render();
}
window.addEventListener('pageshow',refreshToday);
window.addEventListener('focus',refreshToday);
window.setInterval?.(refreshToday,30000);

