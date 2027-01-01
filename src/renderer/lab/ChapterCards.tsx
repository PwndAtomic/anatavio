import {useEffect,useMemo,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import type {Props} from './Flashcards'
import {chapters,recap} from './chapters'
import {extraRows} from './extraChapterCards'
import type {Structure} from '../../shared/types'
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
// Normalize common anatomical abbreviations while preserving body-region distinctions.
const norm=(value:string)=>value.toLowerCase().replace(/^\s*(musculi|musculus|m\.|mm\.)\s+/,'').replace(/[^a-z0-9]/g,'')
const baseTerm=(term:string)=>term.replace(/\s*\([^)]*\)\s*$/,'')
const aliases:Record<string,string[]> = {
 'Musculus flexor carpi radialis':['Flexor radialis carpi'],
 'Musculus flexor carpi ulnaris':['Flexor ulnaris carpi'],
 'Musculus extensor carpi radialis longus':['Extensor radialis longus carpi'],
 'Musculus extensor carpi radialis brevis':['Extensor radialis brevis carpi'],
 'Musculus extensor carpi ulnaris':['Extensor ulnaris carpi'],
 'Articulatio humeri':['Articulatio glenohumeralis'],
 'Articulatio radiocarpalis':['Articulatio radiocarpea'],
 'Articulatio temporomandibularis':['Articulatio temporomandibularis'],
 'Musculus buccinator':['Bucinator'],
 'Musculus obturatorius internus':['Obturator internus'],
 'Musculus obturatorius externus':['Obturator externus'],
 'Musculi lumbricales (manus)':['Musculi lumbricales manus'],
 'Musculi lumbricales (pedis)':['Musculi lumbricales pedis'],
 'Musculi interossei dorsales (manus)':['Musculi interossei dorsales manus'],
 'Musculi interossei dorsales (pedis)':['Musculi interossei dorsales pedis'],
 'Nervus ophthalmicus':['Nervus ophtalmicus'],
 'Ligamentum cruciatum posterius':['Ligamentum cruciatum posterius'],
 'Radix posterior nervi spinalis':['Radix dorsalis'],
 'Radix anterior nervi spinalis':['Radix ventralis'],
}
const regionMatch=(s:Structure,term:string,hc:string)=>{
 const hand=term.endsWith('(manus)'),foot=term.endsWith('(pedis)')
 return !(hand||foot)||s.bodyPart===(hand?'membrum-superius':'membrum-inferius')||
 (hand?/hand|manus|carp/i:/foot|pedis|tars/i).test(s.region+' '+s.latin)||(!s.bodyPart&&hc===(hand?'4':'9'))
}
// Keep the default course focused on visually identifiable essentials.
const coreByChapter: Record<string,string[]> = {"3":["Extremitas acromialis","Extremitas sternalis","Tuberculum conoideum","Angulus inferior (scapula)","Angulus superior (scapula)","Angulus lateralis (scapula)","Fossa subscapularis","Fossa infraspinata","Fossa supraspinata","Spina scapulae","Acromion","Processus coracoideus","Cavitas glenoidalis","Tuberculum supraglenoidale","Tuberculum infraglenoidale","Caput humeri","Collum anatomicum","Collum chirurgicum","Corpus humeri","Tuberculum minus","Tuberculum majus","Sulcus intertubercularis","Tuberositas deltoidea","Capitulum humeri","Trochlea humeri","Epicondylus medialis (humerus)","Epicondylus lateralis (humerus)","Fossa olecrani","Caput radii","Collum radii","Tuberositas radii","Processus styloideus radii","Olecranon","Incisura trochlearis","Incisura radialis","Processus coronoideus (ulna)","Tuberositas ulnae","Caput ulnae","Processus styloideus ulnae","Os triquetrum","Os capitatum","Os trapezoideum","Metacarpus","Phalanx proximalis (manus)","Phalanx media (manus)","Phalanx distalis (manus)","Articulatio sternoclavicularis","Articulatio acromioclavicularis","Articulatio humeri","Ligamentum coracoacromiale","Ligamentum coracoclaviculare","Labrum glenoidale","Articulatio cubiti","Ligamentum collaterale ulnare","Ligamentum collaterale radiale","Ligamentum anulare radii","Articulatio radiocarpalis","Retinaculum flexorum (manus)","Canalis carpi","Articulatio carpometacarpalis pollicis","Carpus","Sulcus nervi radialis","Sulcus nervi ulnaris","Hamulus ossis hamati"],"4":["Musculus trapezius","Musculus sternocleidomastoideus","Musculus omohyoideus","Musculus serratus anterior","Musculus subclavius","Musculus pectoralis minor","Musculus levator scapulae","Musculus rhomboideus minor","Musculus rhomboideus major","Musculus deltoideus","Musculus latissimus dorsi","Musculus teres major","Musculus pectoralis major","Musculus biceps brachii","Musculus triceps brachii","Musculus brachioradialis","Musculus pronator teres","Musculus flexor digitorum superficialis","Musculus flexor carpi radialis","Musculus flexor carpi ulnaris","Musculus flexor digitorum profundus","Musculus flexor pollicis longus","Musculus pronator quadratus","Musculus extensor carpi radialis longus","Musculus extensor carpi radialis brevis","Musculus extensor digitorum","Musculus extensor carpi ulnaris","Musculus supinator","Musculus abductor pollicis longus","Musculus extensor pollicis longus","Musculus abductor pollicis brevis","Musculus opponens pollicis","Musculi lumbricales (manus)","Rotator cuff","Pars descendens musculi trapezii","Pars transversa musculi trapezii","Pars ascendens musculi trapezii","Thenar","Hypothenar"],"5":["Neuron","Dendriet","Axon","Synaps","Myeline","Medulla spinalis","Cauda equina","Conus medullaris","Canalis centralis","Fissura mediana anterior","Substantia grisea","Substantia alba","Cornu anterius","Cornu posterius","Cornu laterale","Ganglion spinale","Radix posterior nervi spinalis","Radix anterior nervi spinalis","Nervus spinalis","Ramus dorsalis","Ramus ventralis","Truncus sympathicus","Dermatoom","Myotoom","Afferente zenuwbaan","Efferente zenuwbaan","Plexus cervicalis","Plexus brachialis","Plexus lumbalis","Plexus sacralis","Reflexboog","Encephalon","Cerebellum","Telencephalon","Diencephalon","Mesencephalon","Hypophysis"],"6":["Musculus multifidus","Musculus quadratus lumborum","Musculus psoas major","Musculus iliacus","Musculi intercostales interni","Musculus transversus thoracis","Hiatus aorticus","Hiatus oesophageus","Foramen venae cavae","Centrum tendineum","Musculus levator ani","Aorta descendens","Vena cava superior","Vena cava inferior","Nervi intercostales","Musculus erector spinae","Nervus pudendus","Nervus phrenicus","Arcus aortae","Processus xiphoideus","Manubrium sterni","Corpus sterni","Cartilagines costales"],"7":["Plexus brachialis","Truncus superior","Truncus medius","Truncus inferior","Fasciculus lateralis","Fasciculus medialis","Fasciculus posterior","Nervus dorsalis scapulae","Nervus suprascapularis","Nervus thoracicus longus","Arteria subclavia","Arteria axillaris","Arteria brachialis","Arteria radialis","Arteria ulnaris","Vena cephalica","Vena basilica","Canalis carpi"],"8":["Os ilium","Os ischii","Os pubis","Crista iliaca","Foramen obturatum","Acetabulum","Incisura ischiadica major","Fossa iliaca","Spina iliaca anterior superior","Spina iliaca anterior inferior","Spina iliaca posterior superior","Spina iliaca posterior inferior","Spina ischiadica","Tuber ischiadicum","Tuberculum pubicum","Os sacrum","Caput femoris","Collum femoris","Linea aspera","Trochanter major","Trochanter minor","Crista intertrochanterica","Condylus medialis (femur)","Condylus lateralis (femur)","Caput fibulae","Collum fibulae","Malleolus lateralis","Malleolus medialis","Condylus medialis (tibia)","Condylus lateralis (tibia)","Tuberositas tibiae","Eminentia intercondylaris","Tuber calcanei","Os cuneiforme mediale","Os cuneiforme intermedium","Os cuneiforme laterale","Metatarsus","Phalanx proximalis (pedis)","Phalanx media (pedis)","Symphysis pubica","Articulatio sacroiliaca","Articulatio coxae","Ligamentum iliofemorale","Ligamentum capitis femoris","Articulatio genus","Ligamentum patellae","Ligamentum collaterale fibulare","Ligamentum collaterale tibiale","Meniscus medialis","Meniscus lateralis","Ligamentum cruciatum anterius","Ligamentum cruciatum posterius","Articulatio talocruralis","Articulatio subtalaris","Ligamentum deltoideum","Fossa intercondylaris femoris","Basis patellae","Apex patellae","Margo anterior tibiae","Tarsus"],"9":["Musculus iliacus","Musculus gluteus maximus","Musculus gluteus minimus","Musculus tensor fasciae latae","Musculus adductor brevis","Musculus adductor magnus","Musculus rectus femoris","Musculus vastus lateralis","Musculus vastus medialis","Musculus vastus intermedius","Musculus biceps femoris","Musculus semitendinosus","Musculus semimembranosus","Pes anserinus","Musculus extensor hallucis longus","Musculus extensor digitorum longus (pedis)","Musculus fibularis longus","Musculus fibularis brevis","Musculus gastrocnemius","Tendo calcaneus","Musculus popliteus","Musculus tibialis posterior","Musculus flexor digitorum longus (pedis)","Musculus flexor hallucis longus","Musculus abductor hallucis","Musculus flexor digitorum brevis","Musculi lumbricales (pedis)","Musculus iliopsoas","Musculus quadriceps femoris","Musculus triceps surae","Tractus iliotibialis"],"10":["Plexus lumbalis","Truncus lumbosacralis","Plexus sacralis","Nervus gluteus inferior","Nervus pudendus","Foramen ischiadicum majus","Foramen ischiadicum minus","Arteria iliaca communis","Arteria iliaca interna","Arteria iliaca externa","Arteria femoralis","Arteria profunda femoris","Arteria poplitea","Arteria tibialis anterior","Arteria tibialis posterior","Arteria fibularis","Arteria dorsalis pedis","Vena femoralis","Vena poplitea","Vena saphena magna","Plexus lumbosacralis","Musculus piriformis","Ligamentum sacrospinale","Ligamentum sacrotuberale","Vena cava inferior"],"11":["Malleus","Incus","Stapes","Sinus frontalis","Sinus maxillaris","Sinus sphenoidalis","Cellulae ethmoidales","Sutura coronalis","Sutura sagittalis","Sutura lambdoidea","Sutura squamosa","Fonticulus anterior","Fonticulus posterior","Fossa cranii anterior","Fossa cranii media","Fossa cranii posterior","Foramen magnum","Condylus occipitalis","Protuberantia occipitalis externa","Canalis nervi hypoglossi","Linea nuchalis superior","Processus zygomaticus (frontale)","Foramen supraorbitale","Margo supraorbitalis","Ala major","Ala minor","Processus pterygoideus","Fissura orbitalis superior","Canalis opticus","Sella turcica","Foramen rotundum","Foramen ovale","Foramen spinosum","Pars petrosa ossis temporalis","Processus styloideus (temporale)","Processus zygomaticus (temporale)","Processus mastoideus","Porus acusticus externus","Fossa mandibularis","Porus acusticus internus","Canalis caroticus","Foramen stylomastoideum","Sinus sagittalis superior","Sinus transversus","Sinus sigmoideus","Calvaria","Neurocranium","Viscerocranium","Atlas (C1)","Foramen jugulare","Foramen lacerum"],"12":["Concha nasalis inferior","Os hyoideum","Corpus mandibulae","Ramus mandibulae","Caput mandibulae","Angulus mandibulae","Incisura mandibulae","Processus coronoideus (mandibula)","Processus condylaris","Foramen mandibulae","Foramen mentale","Pars alveolaris mandibulae","Foramen infraorbitale","Processus alveolaris maxillae","Processus frontalis maxillae","Processus zygomaticus (maxilla)","Processus palatinus maxillae","Lamina horizontalis ossis palatini","Orbita","Fissura orbitalis inferior","Palatum durum","Palatum molle","Septum nasi","Fossa temporalis","Foramen lacerum","Foramen jugulare","Arcus zygomaticus","Collum mandibulae","Concha nasalis media","Concha nasalis superior","Corpus ossis hyoidei","Cornu majus ossis hyoidei","Canalis opticus","Fissura orbitalis superior","Sinus frontalis","Sinus maxillaris"],"13":["Vagina carotica","Glandula submandibularis","Glandula parotidea","Glandula thyroidea","Larynx","Pharynx","Trachea","Oesophagus","Musculus orbicularis oculi","Musculus buccinator","Articulatio temporomandibularis","Musculus masseter","Musculus pterygoideus medialis","Musculus pterygoideus lateralis","Musculus trapezius","Musculus digastricus","Musculus sternohyoideus","Arteria carotis communis","Arteria carotis externa","Arteria carotis interna","Arteria subclavia","Vena jugularis interna","Plexus cervicalis","Nervus olfactorius","Nervus opticus","Nervus oculomotorius","Nervus trochlearis","Nervus trigeminus","Nervus ophthalmicus","Nervus maxillaris","Nervus mandibularis","Nervus abducens","Nervus facialis","Nervus vestibulocochlearis","Nervus glossopharyngeus","Nervus vagus","Nervus accessorius","Nervus hypoglossus","Cartilago thyroidea","Cartilago cricoidea","Epiglottis","Arcus zygomaticus","Os hyoideum","Protuberantia occipitalis externa","Processus mastoideus","Mandibula","Processus spinosus C7","Acromion","Clavicula","Caput mandibulae","Fossa mandibularis"],"14":["Ligamentum longitudinale anterius","Ligamentum longitudinale posterius","Ligamenta flava","Ligamenta interspinalia","Ligamentum supraspinale","Ligamentum nuchae","Ligamenta intertransversaria","Discus intervertebralis","Anulus fibrosus","Nucleus pulposus","Fovea costalis processus transversi","Sinus transversus","Sinus sigmoideus","Plexus lumbalis","Radix posterior nervi spinalis","Radix anterior nervi spinalis","Ganglion spinale","Cornu anterius","Cornu posterius","Ramus dorsalis","Ramus ventralis","Medulla spinalis","Vertebra thoracica","Corpus vertebrae","Arcus vertebrae","Processus spinosus","Processus transversus","Processus articularis superior","Processus articularis inferior","Foramen vertebrale","Musculus coracobrachialis","Musculus pectoralis major","Nervus gluteus inferior","Arteria tibialis anterior","Extremitas sternalis","Ligamentum coracoacromiale"]}
const essentialCard=(card:{hc:string;term:string}) =>
 (coreByChapter[card.hc]||[]).includes(card.term) ||
 chapters.some(ch=>ch.id===card.hc&&ch.terms.some(([term])=>term===card.term)) ||
 /^(Os metacarpale|Os metatarsale) (I|II|III|IV|V)$/.test(card.term)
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
 const [full,setFull]=useState(params.get('fc-detail')==='all')
 return createPortal(<dialog className="ac-study" ref={activate} onCancel={e=>{e.preventDefault();props.onExit()}} aria-label="Anatavio studie">
 <Session key={hc+quiz+full} {...props} {...{hc,select,quizMode:quiz,mode,full,setFull}}/>
 </dialog>,document.body)
}
function activate(el:HTMLDialogElement|null){if(el&&!el.open)el.showModal()}
function Session({boot,engine,advanced,updateQuiz,onExit,hc,select,quizMode,mode,full,setFull}:Config & {
 hc:string;select:(s:string)=>void;quizMode:boolean;mode:(b:boolean)=>void;full:boolean;setFull:(b:boolean)=>void
}){
 const all=useMemo(()=>{
  const structures=boot.layers.flatMap(l=>l.structures)
  const rows: {hc:string;term:string;clue:string;parent?:string}[]=chapters.flatMap(c=>c.terms.map(([term,clue])=>({term,clue,hc:c.id})))
  let section='3'
  for(const line of extraRows.trim().split('\n')){
   if(line.startsWith('@')){section=line.slice(1);continue}
   const [term,clue,parent]=line.split('|')
   if(term&&clue)rows.push({hc:section,term,clue,parent})
  }
  // Individually identify all metacarpals/metatarsals and phalanges.
  for(const [hc,part,latin] of [['3','hand','manus'],['8','voet','pedis']]){
   const digits=['primum','secundum','tertium','quartum','quintum']
   const romans=['I','II','III','IV','V']
   for(let i=0;i<5;i++){
    const s=structures.find(s=>s.layer==='skeleton'&&norm(s.latin)===norm('Os '+digits[i]+' '+(hc==='3'?'metacarpi':'metatarsi')))
    rows.push({hc,term:'Os '+(hc==='3'?'metacarpale ':'metatarsale ')+romans[i],clue:(part==='hand'?'Middenhandsbeen':'Middenvoetsbeen')+' van straal '+romans[i]+'.'})
    if(s)aliases[rows[rows.length-1].term]=[s.latin]
    for(const level of ['proximalis','media','distalis']){
     if(i===0&&level==='media')continue
     const term='Phalanx '+level+' '+romans[i]+' ('+latin+')'
     rows.push({hc,term,clue:(level==='proximalis'?'Basis':level==='media'?'Midden':'Eind')+'kootje van '+part+'straal '+romans[i]+'.'})
     aliases[term]=['Phalanx '+level+' '+digits[i]+' digitorum '+latin]
    }
   }
  }
  const seen=new Set<string>()
  return rows.filter(r=>{const key=r.hc+'|'+r.term;if(seen.has(key))return false;seen.add(key);return true}).map(r=>{
   const terms=[r.term,...(r.term.endsWith('(manus)')||r.term.endsWith('(pedis)')||r.parent?[baseTerm(r.term)]:[]),...(aliases[r.term]||[])].map(norm)
   // A real geometry match is preferred; landmarks may use only a stored anchor on their parent.
   const direct=structures.find(s=>terms.includes(norm(s.latin))&&(!r.parent||norm(s.latin)===norm(r.term))&&regionMatch(s,r.term,r.hc))
   const matches=boot.landmarks.filter(l=>(!r.parent||norm(l.structureLatin)===norm(r.parent)) &&
    (terms.includes(norm(l.latin))||!!r.parent&&norm(l.latin).startsWith(norm(baseTerm(r.term)))))
   const m=matches.length===1?matches[0]:undefined
   const anchored=m?structures.find(s=>norm(s.latin)===norm(m.structureLatin)&&boot.landmarkAnchors[m.id+'@'+s.id]):undefined
   const s=anchored??direct
   return {...r,s,marker:m&&anchored?m.id+'@'+anchored.id:undefined}
  })
 },[boot])
 const deck=useMemo(()=>{
  const selected=all.filter(c=>hc==='all'||(hc==='14'?(c.hc==='14'||recap.includes(c.term)||['Musculus pectoralis major','Nervus gluteus inferior','Arteria tibialis anterior','Radix posterior nervi spinalis','Ligamentum coracoacromiale','Plexus lumbalis','Nervus spinalis','Sinus transversus','Sinus sigmoideus','Extremitas sternalis'].includes(c.term)):hc===c.hc))
  return [...new Map(selected.filter(c=>full||essentialCard(c)).slice().reverse().map(c=>[c.term,c])).values()].reverse()
 },[all,hc,full])
 const terms=deck.map(c=>c.term)
 const key='anatavio.study.v1.'+hc+(quizMode?'.quiz':'.flip')+(full?'':'.core')
 const [run,save]=useState(()=>restore(key,terms))
 const [active,start]=useState(false),[shown,flip]=useState(false)
 const [note,notify]=useState(''),[angle,turn]=useState(0),[context,toggle]=useState(true)
 const [image,paint]=useState<{key:string,url:string|null}>()
 const touch=useRef<number[]|null>(null)
 const pictureRef=useRef<HTMLDivElement>(null)
 const [viewport,setViewport]=useState({size:900,aspect:1})
 const current=active&&run?deck.find(c=>c.term===run.order[run.index]):undefined
 const s=current?.s
 const back=shown||!!run?.picked
 const options=useMemo(()=>current?shuffle([current.term,...shuffle([...new Set(all.filter(c=>c.hc===current.hc&&c.term!==current.term&&(full||essentialCard(c))).map(c=>c.term))]).slice(0,3)]):[],[current,all,full])
 const marker=current?.marker
 const modelFrame=s?.id+'/'+(marker||'')+'/'+angle+'/'+context
 const frame=modelFrame+'/'+viewport.size+'/'+viewport.aspect
 const url=s?(image?.key===frame?image.url:image?.url===null&&image.key.startsWith(modelFrame+'/')?null:undefined):null
 const isText=url===null
 useEffect(()=>{
  const el=pictureRef.current
  if(!el)return
  let raf=0
  const measure=()=>{
   cancelAnimationFrame(raf)
   raf=requestAnimationFrame(()=>{
    const {width,height}=el.getBoundingClientRect()
    if(width<1||height<1)return
    const aspect=Math.round(Math.max(.55,Math.min(2.8,width/height))*20)/20
    const size=Math.max(512,Math.min(1280,Math.round(Math.max(width,height)*Math.min(devicePixelRatio||1,2)/32)*32))
    setViewport(prev=>prev.size===size&&prev.aspect===aspect?prev:{size,aspect})
   })
  }
  const obs=new ResizeObserver(measure);obs.observe(el);measure()
  return()=>{cancelAnimationFrame(raf);obs.disconnect()}
 },[current?.term])
 useEffect(()=>{
  if(!s)return
  let alive=true
  const render=async()=>{
   try{
    if(!boot.layers.some(l=>l.id===s.layer&&l.status==='ready'))throw Error()
    await engine.ensureLayer(s.layer)
    if(s.members?.length)await Promise.all(boot.layers.filter(l=>l.status==='ready'&&l.structures.some(x=>s.members?.includes(x.id))).map(l=>engine.ensureLayer(l.id)))
    if(!alive)return
    if(!engine.hasEntry(s.id)&&!s.members?.some(id=>engine.hasEntry(id)))throw Error()
    const url=engine.renderStudyCard(s.id,angle,context,viewport.size,marker,viewport.aspect)
    if(alive)paint({key:frame,url})
   }catch{if(alive)paint({key:frame,url:null})}
  }
  void render()
  return ()=>{alive=false}
 },[s,frame,engine,angle,context,boot,marker,viewport])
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
   const id=marker?'fc.landmark.'+marker:s.id
   const now=Date.now()
   updateQuiz(d=>({...d,srs:{...d.srs,[id]:review(d.srs[id],ok?'good':'again',now)}}),true)
  }
  reset()
  commit({...run,miss:ok?run.miss:[...run.miss,current.term],index:run.index+(quizMode?0:1),picked:quizMode?term:''})
 }
 const link='https://pwndatomic.github.io/anatavio/app/?start=flash&fc-hc='+hc+'&fc-mode='+(quizMode?'quiz':'flip')+(full?'&fc-detail=all':'')
 async function share(){
  try{
   if(navigator.share)await navigator.share({title:title(hc),url:link})
   else{await navigator.clipboard.writeText(link);notify('Link gekopieerd')}
  }catch(e){if((e as Error).name!=='AbortError')window.prompt('Kopieer deze link',link)}
 }
 function download(){
  const data={title:'Anatavio · '+title(hc)+(full?' · Alle details':' · Kernstructuren'),desc:link,cards:deck.map(c=>({t:c.term,d:c.clue}))}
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
 <div className="ac-row"><button aria-pressed={!full} onClick={()=>setFull(false)}>Kernstructuren</button><button aria-pressed={full} onClick={()=>setFull(true)}>Alle details</button></div>
 <p>{deck.length} kaarten · {deck.filter(c=>c.s).length} gekoppeld aan atlas · {quizMode?'Kies de juiste Latijnse term uit vier opties.':'Zeg de naam hardop en draai de kaart om. Beoordeel daarna jezelf.'}</p>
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
 <section className={'ac-face'+(isText?' ac-text-mode':'')} aria-hidden={back}>
 <progress aria-label="Voortgang" value={run.index} max={run.order.length}/>
 <small>{title(current.hc)}</small>
 {!isText&&<h2>{quizMode?'Welke term past?':'Benoem de structuur'}</h2>}
 <div ref={pictureRef} className={'ac-picture'+(isText?' ac-text-picture':'')} onClick={()=>{if(!quizMode&&url!==undefined)flip(true)}}>
 {url?<img draggable={false} src={url} alt="Benoem de rood gemarkeerde structuur"/>:isText?<div className="ac-text-content"><span>TEKSTKAART · BENOEM DE STRUCTUUR</span><h2>{current.clue}</h2></div>:<p role="status">3D-model laden…</p>}
 </div>
 {url&&<div className="ac-row ac-view-controls"><button disabled={back} onClick={()=>turn((angle+315)%360)} aria-label="Draai 45 graden naar links">↶ 45°</button>{!marker&&<button disabled={back} aria-pressed={context} onClick={()=>toggle(!context)}>{context?'Context aan':'Context uit'}</button>}<button disabled={back} onClick={()=>turn((angle+45)%360)} aria-label="Draai 45 graden naar rechts">45° ↷</button></div>}
 {quizMode?<div className="ac-options">{options.map(t=><button key={t} lang="la" disabled={back||url===undefined} onClick={()=>answer(t)}>{t}</button>)}</div>:
 <button className="ac-main" disabled={back||url===undefined} onClick={()=>flip(true)}>Omdraaien · tik of veeg</button>}
 </section>
 <section className={'ac-face ac-reverse'+(isText?' ac-text-mode':'')} aria-hidden={!back}>
 <small>{quizMode?run.picked===current.term?'✓ Juist':'✕ Onjuist':'Antwoord'}</small>
 {!isText&&<h2 lang="la">{current.term}</h2>}
 <div className={'ac-picture'+(isText?' ac-text-picture':'')}>{url?<img src={url} alt={current.term}/>:isText?<div className="ac-text-content"><span>ANTWOORD</span><h2 lang="la">{current.term}</h2><p>{current.clue}</p></div>:<p role="status">3D-model laden…</p>}</div>
 {quizMode&&run.picked!==current.term&&<div>Jouw keuze · {run.picked}</div>}
 {!isText&&<p>{current.clue}</p>}
 {quizMode?<button disabled={!back} className="ac-main" onClick={advance}>Volgende →</button>:<div className="ac-row">
 <button disabled={!back} onClick={()=>answer('')}>← Opnieuw</button><button className="ac-main" disabled={!back} onClick={()=>answer(current.term)}>Goed →</button></div>}
 </section></div></div>}
 </div>
}
