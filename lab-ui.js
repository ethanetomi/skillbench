const labById = id => labs.find(lab=>lab.id===id);
const labRecord = id => state.labs?.[id] || {answers:[], note:''};
const labTrack = lab => tracks.find(t=>t.id===lab.track);
const labScore = lab => labRecord(lab.id).answers.filter((a,i)=>a.first===lab.steps[i].answer).length;
const labFinished = lab => labRecord(lab.id).answers.length===lab.steps.length;
const labLinked = id => labs.find(lab=>lab.related.includes(id));
const retryDue = (a,step) => a.last===step.answer ? Infinity : a.day+1;
function validLabs(records) {
  if(records===undefined)return true;
  return !!records && typeof records==='object' && !Array.isArray(records)
    && Object.entries(records).every(([id,record])=>{
      const lab=labById(id);
      return lab && record && typeof record.note==='string' && record.note.length<=6000
        && Array.isArray(record.answers) && record.answers.length<=lab.steps.length
        && record.answers.every((a,i)=>a && [a.first,a.last].every(n=>Number.isInteger(n)&&lab.steps[i].choices[n])
          && Number.isInteger(a.day)&&Math.abs(a.day)<1000000);
    });
}
function answerLab(id,index,choice,day=localDay()){
  const lab=labById(id), step=lab?.steps[index];
  if(!step || !Number.isInteger(choice) || !step.choices[choice])return false;
  const record=labRecord(id), old=record.answers[index];
  if(old ? retryDue(old,step)>day : index!==record.answers.length)return false;
  record.answers[index]={first:old?.first??choice,last:choice,day};
  state.labs[id]=record;
  return true;
}
function labSuggestion(day=localDay()){
  const attempts=labs.flatMap(l=>labRecord(l.id).answers.map((a,i)=>({lab:l,i,a,due:retryDue(a,l.steps[i])})));
  const recent=attempts.filter(x=>x.a.day===day);
  const retry=attempts.filter(x=>x.due<=day).sort((a,b)=>a.due-b.due)[0];
  const partial=labs.find(l=>labRecord(l.id).answers.length&&!labFinished(l));
  const finishedToday=recent.find(x=>labFinished(x.lab));
  if(finishedToday && !retry)return {lab:finishedToday.lab,reason:'Practice logged today',complete:true};
  if(retry)return {lab:retry.lab,i:retry.i,reason:'Retry a missed decision'};
  if(partial)return {lab:partial,reason:'Continue your investigation'};
  const focus=state.study.focus;
  const open=labs.filter(l=>!labFinished(l));
  const candidates=open.some(l=>l.track===focus)?open.filter(l=>l.track===focus):open;
  function rank(lab){
    const weak=reviewCards.some(c=>lab.related.includes(c.lesson.id) &&
      (state.study.missed[c.key] || state.study.cards[c.key]?.stage===0));
    const learned=lab.related.filter(id=>state.completed[id]).length;
    const relevant=lab.related.includes(state.study.started);
    return {lab,score:(weak?100:0)+(relevant?10:0)+learned,
      reason:weak?'Practice a missed quiz concept':relevant?'Apply your current lesson':learned?'Build on a completed lesson':'Try a guided case'};
  }
  return candidates.map(rank).sort((a,b)=>b.score-a.score)[0];
}
function labBanner(){
  const pick=labSuggestion();
  if(!pick)return `<div class="day-item"><span class="step-icon">✓</span><div><h2>All labs explored</h2><p>Any missed decisions return tomorrow.</p></div><a class="btn secondary" href="#labs">Review labs</a></div>`;
  const {lab,i,reason,complete}=pick;
  return `<div class="day-item lab-pick"><span class="step-icon" aria-hidden="true">${complete?'✓':'◎'}</span>
    <div><div class="eyebrow">Optional lab · ${i===undefined?'12 min':'3 min'}</div>
    <h2>${lab.title}</h2><p>${reason} · ${labTrack(lab).name}</p></div>
    <a class="btn secondary" href="#lab/${lab.id}${i===undefined?'':'/'+i}">${complete?'See results':i!==undefined?'Retry decision':labRecord(lab.id).answers.length?'Resume lab':'Open lab'}</a></div>`;
}
function labTotals(){
  const answered=labs.reduce((n,l)=>n+labRecord(l.id).answers.length,0);
  const correct=labs.reduce((n,l)=>n+labScore(l),0);
  const pending=labs.reduce((n,l)=>n+labRecord(l.id).answers.filter((a,i)=>a.last!==l.steps[i].answer).length,0);
  return `<div class="lab-stats"><div><b>${labs.filter(labFinished).length} / ${labs.length}</b>Labs finished</div><div><b>${answered?correct+' / '+answered:'—'}</b>Right on first try</div><div><b>${pending}</b>To revisit</div></div>`;
}
function labLibrary(filter){
  const active=tracks.some(t=>t.id===filter)?filter:'all';
  return `<div class="lab-intro"><div class="eyebrow">Applied practice</div><h1>Case labs</h1>
    <p>Inspect simulated records, make three decisions and write a handoff. Missed decisions reopen the next day.</p></div>
    ${labTotals()}
    <div class="filters">${[{id:'all',name:'All labs'},...tracks].map(t=>`<a href="#labs/${t.id}" ${active===t.id?'aria-current="page"':''}>${t.name}</a>`).join('')}</div>
    <div class="lab-grid">${labs.filter(l=>active==='all'||l.track===active).map(l=>{
      const r=labRecord(l.id);
      const i=r.answers.findIndex((a,i)=>retryDue(a,l.steps[i])<=localDay());
      const status=i>=0?'Retry available':labFinished(l)?labScore(l)+'/3 right on first try':r.answers.length?r.answers.length+'/3 decisions':'12 min';
      return `<a class="lab-card" href="#lab/${l.id}${i>=0?'/'+i:''}" style="--accent:${labTrack(l).color}">
        <span class="eyebrow">${labTrack(l).name}</span><h2>${l.title}</h2><p>${l.brief}</p>
        <div><strong>${i>=0?'Retry decision':labFinished(l)?'View results':r.answers.length?'Resume lab':'Start lab'}</strong><span>${status}</span></div></a>`;
    }).join('')}</div>`;
}
function labLink(id){
  const l=labLinked(id);
  return l?`<div class="lab-link"><div class="eyebrow">Related lab · ${l.skill}</div><a href="#lab/${l.id}">${l.title}</a><p>${l.brief}</p></div>`:'';
}
function resultText(step,a){
  const ok=a.last===step.answer;
  return `<div class="feedback ${ok?'correct':'wrong'}"><b>${ok?'Correct':'Try this again tomorrow'}</b>
    <p>${step.choices[a.last][1]}</p>${ok?'':`<strong>Best choice</strong><p>${step.choices[step.answer][0]}</p><p>${step.choices[step.answer][1]}</p>`}</div>`;
}
function labPage(id,part){
  const lab=labById(id);
  if(!lab)return labLibrary();
  const record=labRecord(id);
  const idx=part!==undefined && /^[0-2]$/.test(part)?Math.min(Number(part),record.answers.length):record.answers.length;
  const step=lab.steps[idx], a=record.answers[idx], retry=a && retryDue(a,step)<=localDay();
  const header=`<div class="lab-page reading"><a class="back" href="#labs/${lab.track}">All ${labTrack(lab).name} labs</a>
    <div class="eyebrow">${lab.skill} · Simulation</div><h1>${lab.title}</h1><p>${lab.brief}</p>
    <div class="lab-steps">${lab.steps.map((s,i)=>{
      const label=`${i+1} · ${record.answers[i]?'Done':'Decision'}`;
      return i<=record.answers.length?`<a href="#lab/${id}/${i}" ${i===idx?'aria-current="step"':''}>${label}</a>`:`<span>${label}</span>`;
    }).join('')}</div>`;
  if(!step)return header+labDebrief(lab,record)+'</div>';
  return header+`<section class="panel">
    ${idx?`<details><summary>Earlier evidence</summary>${lab.steps.slice(0,idx).map(s=>`<h3>${s.label}</h3><pre>${esc(s.log)}</pre>`).join('')}</details>`:''}
    <div class="evidence"><b>${step.label}</b><pre>${esc(step.log)}</pre></div>
    ${a&&!retry?`<h2>${step.question}</h2><p>Your choice · ${step.choices[a.last][0]}</p>${resultText(step,a)}
      <div class="actions"><a class="btn" href="#lab/${id}/${idx+1}">${idx===2?'See debrief':'Next decision'}</a></div>`:
    `<form id="lab-form" data-lab="${id}" data-index="${idx}">
      <fieldset><legend>${retry?'Retry · ':''}${step.question}</legend>
      ${step.choices.map(([label],i)=>`<label class="option"><input type="radio" name="decision" value="${i}" required>${label}</label>`).join('')}</fieldset>
      <button type="submit" class="btn">Check decision</button></form>`}
    </section><a class="back" href="#home">Daily plan</a></div>`;
}
function labDebrief(lab,record){
  const score=labScore(lab);
  return `<section class="panel"><div class="eyebrow">Case debrief</div><h2>${score} of 3 right on the first try</h2>
    ${record.answers.map((a,i)=>{
      const step=lab.steps[i],due=retryDue(a,step);
      const label=due===Infinity?(a.first===step.answer?'Correct':'Corrected'):due<=localDay()?'Retry now':'Retry '+dateLabel(due);
      return `<a class="result-row" href="#lab/${lab.id}/${i}"><strong>${step.question}</strong><span>${label}</span></a>`;
    }).join('')}
    <h2>Write your handoff</h2><p>${lab.prompt}</p>
    <textarea aria-label="Case handoff" maxlength="6000" id="lab-note" data-lab="${lab.id}" placeholder="Evidence, decision, owner and next check…">${esc(record.note)}</textarea>
    <small id="lab-status" role="status">Your handoff saves on this device.</small>
    <details><summary>Compare with a worked example</summary><p>${lab.example}</p></details>
    <h3>Keep practicing</h3>${lab.related.map(id=>`<a class="source-link" href="#lesson/${id}">${byId(id).title}</a>`).join('')}
    <div class="actions"><a class="btn" href="#home">Daily plan</a><a class="btn secondary" href="#labs">Browse labs</a></div></section>`;
}
function bindLabs(){
  const form=document.querySelector('#lab-form');
  if(form)form.onsubmit=e=>{
    e.preventDefault();
    const choice=new FormData(form).get('decision');
    if(choice===null)return;
    const {lab,index}=form.dataset;
    if(!answerLab(lab,Number(index),Number(choice)))return;
    save();
    const target='#lab/'+lab+'/'+index;
    if(location.hash!==target)history.replaceState(null,"",target);
    render();
    const feedback=document.querySelector('.lab-page .feedback');
    if(feedback){feedback.tabIndex=-1; feedback.focus()}
  };
  const field=document.querySelector('#lab-note');
  if(field)field.oninput=()=>{
    state.labs[field.dataset.lab].note=field.value;
    save();
    document.querySelector('#lab-status').textContent=storageOK?'Saved on this device.':'Export a backup before closing.';
  };
}

