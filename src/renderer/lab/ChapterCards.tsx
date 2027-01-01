import {useEffect,useMemo,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import type {Props} from './Flashcards'
import {chapters,recap} from './chapters'
import {review} from './srs'
import './chapterCards.css'

type Config=Props & {advanced:()=>void}
type Run={order:string[],index:number,miss:string[],picked:string}
const decks=[{id:'all',title:'Alle hoofdstukken'},...chapters,{id:'14',title:'Herhalingsronde'}]
const title=(id:string)=> (id==='all'?'':'HC'+id+' · ')+decks.find(d=>d.id===id)?.title
function shuffle<T>(list:T[]){
 const a=list.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function restore(key:string,terms:string[]):Run|null{
 try{
  const r=JSON.parse(localStorage.getItem(key)||'null') as Run
  if(r && Array.isArray(r.order)&&r.order.length && r.order.every(t=>terms.includes(t)) &&
     Number.isInteger(r.index)&&r.index>=0&&r.index<=r.order.length&&Array.isArray(r.miss)&&
     r.miss.every(t=>r.order.includes(t))&&typeof r.picked==='string')return r
 }catch{/* Storage may be disabled */}
 return null
}
export function ChapterCards(props:Config){
 const params=new URLSearchParams(location.search)
 const [hc,select]=useState(decks.find(d=>d.id===params.get('fc-hc'))?.id||'all')
 const [quiz,mode]=useState(params.get('fc-mode')==='quiz')
 return createPortal(<dialog className="ac-study" ref={activate} onCancel={e=>{e.preventDefault();props.onExit()}} aria-label="Anatavio studie">
 <Session key={hc+quiz} {...props} {...{hc,select,quizMode:quiz,mode}}/>
 </dialog>,document.body)
}
function activate(el:HTMLDialogElement|null){if(el&&!el.open)el.showModal()}
function Session({boot,engine,advanced,updateQuiz,onExit,hc,select,quizMode,mode}:Config & {
 hc:string;select:(s:string)=>void;quizMode:boolean;mode:(b:boolean)=>void
}){
 const all=useMemo(()=>{
  const structures=boot.layers.flatMap(l=>l.structures)
  return chapters.flatMap(c=>c.terms.map(([term,clue])=>({
   term,clue,hc:c.id,s:structures.find(s=>s.layer===c.layer&&s.latin===term)
  })))
 },[boot])
 const deck=all.filter(c=>hc==='all'||(hc==='14'?recap.includes(c.term):hc===c.hc))
 const terms=deck.map(c=>c.term)
 const key='anatavio.study.v1.'+hc+(quizMode?'.quiz':'.flip')
 const [run,save]=useState(()=>restore(key,terms))
 const [active,start]=useState(false),[shown,flip]=useState(false)
 const [note,notify]=useState(''),[angle,turn]=useState(0),[context,toggle]=useState(true)
 const [image,paint]=useState<{key:string,url:string|null}>()
 const touch=useRef<number[]|null>(null)
 const current=active&&run?deck.find(c=>c.term===run.order[run.index]):undefined
 const s=current?.s
 const back=shown||!!run?.picked
 const options=useMemo(()=>current?shuffle([current.term,...shuffle(all.filter(c=>c.hc===current.hc&&c!==current)).slice(0,3).map(c=>c.term)]):[],[current,all])
 const frame=s?.id+'/'+angle+'/'+context
 const url=s&&image?.key!==frame?undefined:s?image?.url:null
 useEffect(()=>{
  if(!s)return
  let alive=true
  const render=async()=>{
   try{
    if(!boot.layers.some(l=>l.id===s.layer&&l.status==='ready'))throw Error()
    await engine.ensureLayer(s.layer)
    if(!alive)return
    if(!engine.hasEntry(s.id))throw Error()
    const size=Math.min(1024,Math.round(Math.max(innerWidth,innerHeight)*devicePixelRatio))
    paint({key:frame,url:engine.renderStudyCard(s.id,angle,context,size)})
   }catch{if(alive)paint({key:frame,url:null})}
  }
  void render()
  return ()=>{alive=false}
 },[s,frame,engine,angle,context,boot])
 function commit(r:Run){
  save(r)
  try{localStorage.setItem(key,JSON.stringify(r))}
  catch{notify('Opslaan lukt niet. Je voortgang blijft alleen in deze sessie.')}
 }
 function reset(){flip(false);turn(0);toggle(true)}
 function begin(list:string[]){
  reset();commit({order:shuffle(list),index:0,miss:[],picked:''});start(true)
 }
 function advance(){
  if(!run)return
  reset();commit({...run,index:run.index+1,picked:''})
 }
 function answer(term:string){
  if(!current||!run||run.picked)return
  const ok=term===current.term
  if(s){
   const now=Date.now()
   updateQuiz(d=>({...d,srs:{...d.srs,[s.id]:review(d.srs[s.id],ok?'good':'again',now)}}),true)
  }
  reset()
  commit({...run,miss:ok?run.miss:[...run.miss,current.term],index:run.index+(quizMode?0:1),picked:quizMode?term:''})
 }
 const link='https://pwndatomic.github.io/anatavio/app/?start=flash&fc-hc='+hc+'&fc-mode='+(quizMode?'quiz':'flip')
 async function share(){
  try{
   if(navigator.share)await navigator.share({title:title(hc),url:link})
   else{await navigator.clipboard.writeText(link);notify('Link gekopieerd')}
  }catch(e){if((e as Error).name!=='AbortError')window.prompt('Kopieer deze link',link)}
 }
 function download(){
  const data={title:'Anatavio · '+title(hc),desc:link,cards:deck.map(c=>({t:c.term,d:c.clue}))}
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
  a.download='Anatavio-'+hc+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 const finished=run&&run.index===run.order.length
 return <div className="ac-wrap">
 <div className="ac-bar">
 <button onClick={()=>{if(active){start(false);reset()}else onExit()}}>‹ {active?'Hoofdstukken':'Atlas'}</button>
 <b>{active&&run?Math.min(run.index+1,run.order.length)+' / '+run.order.length:'Anatavio × Lumora'}</b>
 <button onClick={share}>Delen ↗</button>
 </div>
 {note&&<small role="status">{note}</small>}
 {!active||!run||!current?<section className="ac-menu">
 <div className="ac-inner">
 <small>ANATOMIE &nbsp; / &nbsp; 3D</small>
 <h1>{finished&&run? (run.index-run.miss.length)+' van '+run.index+' goed':'Wat herken je?'}</h1>
 <select aria-label="Hoofdstuk" value={hc} onChange={e=>select(e.target.value)}>{decks.map(d=><option key={d.id} value={d.id}>{title(d.id)}</option>)}</select>
 <div className="ac-row">{['Flashcards','Quiz'].map((l,i)=><button key={l} aria-pressed={quizMode===!!i} onClick={()=>mode(!!i)}>{l}</button>)}</div>
 <p>{deck.length} kaarten · {quizMode?'Kies de juiste Latijnse term uit vier opties.':'Zeg de naam hardop en draai de kaart om. Beoordeel daarna jezelf.'}</p>
 {run&&!finished&&<button className="ac-main" onClick={()=>start(true)}>Hervat bij kaart {run.index+1} van {run.order.length}</button>}
 {finished&&run&&run.miss.length>0&&<button className="ac-main" onClick={()=>begin(run.miss)}>Herhaal fouten ({run.miss.length})</button>}
 <button className={run?'':'ac-main'} onClick={()=>{if(!run||finished||confirm('Huidige ronde vervangen?'))begin(terms)}}>{run?'Nieuwe ronde':'Start'}</button>
 <div className="ac-row"><button onClick={advanced}>Atlasfilters</button><button onClick={download}>Lumora ↓ JSON</button></div>
 <small>Voortgang per hoofdstuk en modus op dit apparaat. Importeer de JSON in Lumora voor tekstkaarten.</small>
 </div></section>:
 <div className="ac-stage" key={current.term} onTouchStart={e=>{
 const p=e.touches[0];touch.current=e.touches.length===1&&!(e.target as HTMLElement).closest('button')?[p.clientX,p.clientY]:null
 }} onTouchCancel={()=>touch.current=null} onTouchEnd={e=>{
 const from=touch.current;touch.current=null
 if(!from||quizMode)return
 const p=e.changedTouches[0],dx=p.clientX-from[0]
 if(Math.abs(dx)>Math.max(55,Math.abs(p.clientY-from[1])*1.5)){
 if(shown)answer(dx>0?current.term:'');else if(url!==undefined)flip(true)
 }
 }}>
 <div className={'ac-flip'+(back?' ac-back':'')}>
 <section className="ac-face" aria-hidden={back}>
 <progress aria-label="Voortgang" value={run.index} max={run.order.length}/>
 <small>{title(current.hc)}</small>
 <h2>{quizMode?'Welke term past?':'Benoem de structuur'}</h2>
 <div className="ac-picture" onClick={()=>{if(!quizMode&&url!==undefined)flip(true)}}>
 {url?<img draggable={false} src={url} alt="Benoem de rood gemarkeerde structuur"/>:url===null?<p>{current.clue}</p>:<p role="status">3D-model laden…</p>}
 </div>
 {url&&<div className="ac-row"><button disabled={back} onClick={()=>turn((angle+270)%360)}>↶ 90°</button><button disabled={back} aria-pressed={context} onClick={()=>toggle(!context)}>Context</button><button disabled={back} onClick={()=>turn((angle+90)%360)}>90° ↷</button></div>}
 {quizMode?<div className="ac-options">{options.map(t=><button key={t} lang="la" disabled={back||url===undefined} onClick={()=>answer(t)}>{t}</button>)}</div>:
 <button className="ac-main" disabled={back||url===undefined} onClick={()=>flip(true)}>Omdraaien · tik of veeg</button>}
 </section>
 <section className="ac-face ac-reverse" aria-hidden={!back}>
 <small>{quizMode?run.picked===current.term?'✓ Juist':'✕ Onjuist':'Antwoord'}</small>
 <h2 lang="la">{current.term}</h2>
 <div className="ac-picture">{url&&<img src={url} alt={current.term}/>}</div>
 {quizMode&&run.picked!==current.term&&<div>Jouw keuze · {run.picked}</div>}
 <p>{current.clue}</p>
 {quizMode?<button disabled={!back} className="ac-main" onClick={advance}>Volgende →</button>:<div className="ac-row">
 <button disabled={!back} onClick={()=>answer('')}>← Opnieuw</button><button className="ac-main" disabled={!back} onClick={()=>answer(current.term)}>Goed →</button></div>}
 </section></div></div>}
 </div>
}
