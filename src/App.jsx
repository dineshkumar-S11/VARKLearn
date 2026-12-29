import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Brain, ChartNoAxesCombined, Check, Eye, GraduationCap, Headphones, Menu, MousePointer2, Database, FlaskConical, Lightbulb, Mail, Workflow, ScanEye, Sparkles, X, Volume2, Maximize2, LayoutDashboard, Users, ChartBar, ShieldCheck, FileText, Settings, Clock3, CalendarDays, PlayCircle, BookMarked, ChevronRight, Plus, LogOut, UserRound, Activity, CircleHelp, Search, Bell, LockKeyhole, ClipboardList } from "lucide-react";
import "./App.css";
gsap.registerPlugin(ScrollTrigger);

const vark = [
  { key:"V", title:"Visual", desc:"Information represented through diagrams, charts, maps and visual patterns.", icon:Eye, tone:"sage" },
  { key:"A", title:"Aural", desc:"Information explored through listening, discussion and spoken explanations.", icon:Headphones, tone:"sand" },
  { key:"R", title:"Read / Write", desc:"Information understood through written words, notes, lists and reading.", icon:BookOpen, tone:"sage" },
  { key:"K", title:"Kinesthetic", desc:"Information explored through experience, practice and hands-on activities.", icon:MousePointer2, tone:"sand" }
];
const photoSet = {
  hero: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=85",
  visual: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=85",
  aural: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=85",
  read: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
  kin: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85"
};
const steps = [
  {n:"01",title:"Behavioural data",text:"Collect relevant learning-platform interaction features.",icon:Database},
  {n:"02",title:"Prepare & process",text:"Validate records and prepare features for the model.",icon:Workflow},
  {n:"03",title:"Machine learning",text:"Evaluate classification algorithms using a careful protocol.",icon:Brain},
  {n:"04",title:"Explore prediction",text:"Display a predicted preference with clear limitations.",icon:ChartNoAxesCombined}
];
function Navbar({onAuth}){
 const [open,setOpen]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>70);onScroll();window.addEventListener("scroll",onScroll,{passive:true});return()=>window.removeEventListener("scroll",onScroll)},[]);
 const links=[["About","#about"],["VARK","#vark"],["Method","#method"],["Research","#research"],["Contact","#contact"]];
 return <header className={`navbar navbar-glass${scrolled?" is-scrolled":""}`}><a className="brand" href="#home"><span className="brand-mark"><GraduationCap/></span><span>VARK<span className="brand-light">Learn</span></span></a><nav className={open?"nav-links open":"nav-links"}>{links.map(([t,h])=><a key={t} href={h} onClick={()=>setOpen(false)}>{t}</a>)}</nav><div className="nav-actions"><button className="button button-outline button-small" onClick={()=>onAuth("login")}>Login</button><button className="button button-green button-small" onClick={()=>onAuth("register")}>Register <ArrowUpRight size={14}/></button></div><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></header>
}
function Hero({onAuth}){return <section className="hero hero-cinematic" id="home"><video className="hero-background-video" autoPlay loop muted playsInline preload="auto" poster={photoSet.hero} aria-label="Student studying in a focused learning environment"><source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4"/></video><div className="hero-video-tint"/><div className="hero-nav-wrap"><Navbar onAuth={onAuth}/></div><div className="hero-cinematic-content"><div className="eyebrow"><span className="eyebrow-dot"/> A RESEARCH-LED LEARNING EXPERIENCE</div><h1>Understand how<br/><em>students learn.</em></h1><p className="hero-lead">Exploring whether learning-platform behaviour can help predict students’ self-reported VARK preferences through machine learning.</p><div className="hero-cta"><a className="button liquid-glass hero-glass-cta" href="#about">Explore the project <ArrowUpRight size={17}/></a><a className="text-link hero-discover-link" href="#vark">Discover VARK <ArrowRight size={16}/></a></div></div><div className="hero-bottom"><span>STUDENT-CENTRED RESEARCH</span><span>BEHAVIOURAL DATA × MACHINE LEARNING</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13}/></a></div></section>}
function Intro(){return <section className="intro section-pad" id="about"><div className="section-kicker">01 — THE IDEA</div><div className="intro-grid"><h2>Learning is personal.<br/><span>Understanding it is a science.</span></h2><div className="intro-text"><p>This project investigates whether patterns in students’ digital learning behaviour can provide useful signals about their self-reported learning preferences.</p><p>We combine a research-focused machine-learning workflow with a practical web application for exploring predictions and model evaluation.</p><a className="under-link" href="#method">Explore our approach <ArrowUpRight size={15}/></a></div></div><div className="intro-statement"><span>OUR GUIDING QUESTION</span><p>Can everyday learning interactions help us understand how students prefer to engage with information?</p><Lightbulb size={36}/></div></section>}
function Vark(){
 const [bookOpen,setBookOpen]=useState(false);
 const [closing,setClosing]=useState(false);
 const [selectedCategory,setSelectedCategory]=useState(null);
 const [pageView,setPageView]=useState("history");
 const [pageFlip,setPageFlip]=useState(false);
 const [flipDirection,setFlipDirection]=useState("forward");
 const [turnTarget,setTurnTarget]=useState(null);
 const flipTimer=useRef(null);
 const flipEndTimer=useRef(null);
 // Keep the current spread mounted until the turning sheet reaches the spine.
 // Apply the destination view and category together to avoid a transient null category render.
 const turnToPage=(next,nextCategory=null,direction="forward")=>{
  if(pageFlip || (next===pageView && nextCategory===selectedCategory))return;
  window.clearTimeout(flipTimer.current);
  window.clearTimeout(flipEndTimer.current);
  setFlipDirection(direction);
  setTurnTarget({view:next,category:nextCategory});
  setPageFlip(true);
  flipTimer.current=window.setTimeout(()=>{
   setPageView(next);
   setSelectedCategory(nextCategory);
  },410);
  flipEndTimer.current=window.setTimeout(()=>{setPageFlip(false);setTurnTarget(null)},830);
 };
 const openBook=()=>{window.clearTimeout(flipTimer.current);window.clearTimeout(flipEndTimer.current);setSelectedCategory(null);setPageView("history");setPageFlip(false);setTurnTarget(null);setClosing(false);setBookOpen(true)};
 const closeBook=()=>{if(closing)return;setClosing(true);window.setTimeout(()=>{setBookOpen(false);setClosing(false);setSelectedCategory(null);setPageView("history");setPageFlip(false);setTurnTarget(null)},850)};
 const chooseCategory=(key)=>turnToPage("category",key,"forward");
 const nextToSelector=()=>turnToPage("selector",null,"forward");
 const backToHistory=()=>turnToPage("history",null,"backward");
 const nextCategory=()=>{
  if(pageFlip || activeIndex<0 || activeIndex>=vark.length-1)return;
  turnToPage("category",vark[activeIndex+1].key,"forward");
 };
 const previousCategory=()=>{
  if(pageFlip)return;
  const previousIndex=activeIndex-1;
  if(previousIndex<0){turnToPage("selector",null,"backward");return;}
  turnToPage("category",vark[previousIndex].key,"backward");
 };
 const activeIndex=vark.findIndex(item=>item.key===selectedCategory);
 const active=vark[activeIndex];
 const categoryDetails={
  V:{heading:"Visual preference",intro:"Visual preference concerns taking in information through graphical and spatial representations such as diagrams, charts, maps, flowcharts and patterns. In VARK, it does not simply mean photographs or videos.",traits:["Prefer diagrams, charts, maps and flowcharts","Notice relationships, structure and visual patterns","Use symbols, layouts and spatial organisation"],strategies:["Convert processes into flowcharts","Use concept maps to connect ideas","Compare information with charts and labelled diagrams"],examples:["Summarising a process as a diagram","Comparing values with a chart","Mapping a topic with connected concepts"]},
  A:{heading:"Aural preference",intro:"Aural preference involves learning through heard and spoken information, including discussion, explanation, conversation and listening.",traits:["Value spoken explanations and discussion","Use conversation to clarify ideas","May benefit from explaining concepts aloud"],strategies:["Discuss a topic with a study partner","Listen to explanations and recorded lessons","Say key ideas aloud and ask questions"],examples:["Joining a group discussion","Explaining a concept verbally","Listening to a lecture and reviewing key points"]},
  R:{heading:"Read / Write preference",intro:"Read / Write preference involves information displayed as words and text-based input and output, including reading and writing in many forms.",traits:["Prefer written explanations and text","Use lists, notes and written summaries","Often revisit information by reading and rewriting"],strategies:["Create structured notes and summaries","Use headings, lists and written definitions","Read reference material and rewrite key ideas"],examples:["Reading textbooks or articles","Writing a summary after a lesson","Preparing revision notes and written practice"]},
  K:{heading:"Kinesthetic preference",intro:"Kinesthetic preference involves learning through experience, practice, concrete examples and application in realistic situations.",traits:["Value practical examples and experience","Learn through doing, trying and applying","Connect ideas to real situations and practice"],strategies:["Build or demonstrate a working example","Use simulations, experiments and practical tasks","Relate concepts to real-life cases"],examples:["Conducting a practical experiment","Building a model or prototype","Practising a process in a realistic scenario"]}
 };
 useEffect(()=>()=>{window.clearTimeout(flipTimer.current);window.clearTimeout(flipEndTimer.current)},[]);
 useEffect(()=>{
  if(!bookOpen)return;
  const previous=document.body.style.overflow;
  document.body.style.overflow="hidden";
  const onKey=(event)=>{if(event.key==="Escape")closeBook();if(event.key==="ArrowLeft"&&pageView==="category")previousCategory()};
  window.addEventListener("keydown",onKey);
  return()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",onKey)};
 },[bookOpen,closing,pageView,selectedCategory]);
 return <section className="vark-section section-pad" id="vark">
  <div className="section-head"><div><div className="section-kicker">02 — THE VARK MODEL</div><h2>Four ways to<br/><em>explore learning.</em></h2></div><p>VARK describes four broad categories of self-reported learning preference. These are preferences, not measures of intelligence or fixed abilities.</p></div>
  <div className="vark-book-feature"><button type="button" className="vark-book-stage book-launch" onClick={openBook} aria-label="Open the VARK learning book"><span className="vark-book-cover"><span className="book-pages"><span></span><span></span><span></span></span><span className="book-spine"></span><span className="book-overline">A GUIDE TO</span><strong>VARK<br/><i>Learning</i></strong><span className="book-rule"></span><small>FOUR PREFERENCES · ONE LEARNING JOURNEY</small><span className="book-symbol"><BookOpen size={34}/></span><span className="book-open-hint">CLICK TO OPEN</span></span><span className="book-shadow"></span></button>
   <div className="vark-book-copy"><span className="book-label">EXPLORE THE FRAMEWORK</span><h3>Four perspectives.<br/><em>One curious mind.</em></h3><p>Discover the four self-reported preference categories used in the VARK model. Each category offers a different lens for describing how a learner prefers to engage with information.</p><button type="button" className="under-link book-explore-trigger" onClick={openBook}>Explore the four categories <ArrowUpRight size={15}/></button></div>
  </div>
  <div className="vark-footnote">* Multimodal preferences are included only when supported by the selected instrument’s scoring rules.</div>
  {bookOpen&&createPortal(<div className={`book-experience${closing?" is-closing":""}`} role="dialog" aria-modal="true" aria-label="VARK learning book">
   <button className="book-experience-close" onClick={closeBook} aria-label="Close book"><X size={21}/><span>Close book</span></button>
   <div className="book-experience-kicker">VARKLEARN · THE FRAMEWORK</div>
   <div className={`book-experience-spread${pageFlip?` is-turning turn-${flipDirection}`:""}`}>
    <div className="page-turn-leaf" aria-hidden="true">
      <div className="page-turn-face page-turn-front"><span className="turn-face-kicker">VARKLEARN · THE FRAMEWORK</span><strong>{pageView==="history"?"THE ORIGIN OF VARK":pageView==="selector"?"EXPLORE THE PREFERENCES":`CHAPTER ${String(activeIndex+1).padStart(2,"0")}`}</strong><i>{pageView==="history"?"VARK · Learning preference model":pageView==="selector"?"Four ways to engage with information":active?.title||"Learning preference"}</i><span className="turn-face-lines"/></div>
      <div className="page-turn-face page-turn-back"><span className="turn-face-kicker">VARKLEARN · THE FRAMEWORK</span><strong>{turnTarget?.view==="selector"?"FOUR PREFERENCES":turnTarget?.view==="history"?"THE ORIGIN OF VARK":`CHAPTER ${String((vark.findIndex(x=>x.key===turnTarget?.category)+1)||1).padStart(2,"0")}`}</strong><i>{turnTarget?.view==="selector"?"Choose a VARK category":turnTarget?.view==="history"?"VARK · Learning preference model":vark.find(x=>x.key===turnTarget?.category)?.title||"Learning preference"}</i><span className="turn-face-lines"/></div>
    </div>
    {pageView==="history"?<>
     <article className="book-page history-page-left"><div className="history-portrait"><img className="neil-fleming-portrait" src="/neil-d-fleming.webp" alt="Portrait of Neil D. Fleming, creator of the original VARK questionnaire"/><span className="portrait-caption">Neil D. Fleming · 1939–2022</span></div><div className="history-timeline"><span>KEY TIMELINE</span><div><b>1987</b><small>VARK developed by Neil Fleming</small></div><div><b>1992</b><small>Fleming &amp; Mills publish the foundational paper</small></div><div><b>Today</b><small>Used as a prompt for reflecting on preferences</small></div></div></article>
     <article className="book-page history-page-right"><span className="page-number">01 — 02</span><p className="page-overline">THE ORIGIN OF VARK</p><h2>VARK<br/><em>The learning preference model</em></h2><div className="history-founder">NEIL D. FLEMING</div><p>Neil D. Fleming was a New Zealand educator and teacher who designed the original VARK questionnaire and associated resources.</p><h3>How it began</h3><p>Fleming introduced VARK in 1987 as a way to help learners reflect on how they prefer to take in and work with information.</p><div className="history-note">The foundational 1992 paper, <i>“Not Another Inventory, Rather a Catalyst for Reflection,”</i> was co-authored by Neil Fleming and Colleen Mills.</div><button className="history-continue" onClick={nextToSelector}>Explore the four preferences <ArrowRight size={16}/></button><button className="book-page-forward" type="button" onClick={nextToSelector} aria-label="Turn to the next spread">Next page <ArrowRight size={18}/></button><small className="history-source-note">History based on VARK Learn’s founder biography and publication information.</small></article>
    </>:pageView==="selector"?<>
     <article className="book-page selector-page-left"><button className="book-page-back" type="button" onClick={backToHistory} aria-label="Return to history"><ArrowRight size={17}/> Previous page</button><span className="page-number">03 — 04</span><p className="page-overline">EXPLORE THE FOUR PREFERENCES</p><h2>Four ways<br/><em>to engage with information.</em></h2><p>Choose a letter in the circle to open its chapter. Each preference describes a different way people may prefer to take in and work with information.</p><div className="page-note">VARK preferences can overlap. They are not fixed labels or measures of ability.</div></article>
     <article className="book-page selector-page-right"><div className="vark-wheel" aria-label="Choose a VARK category">{vark.map(({key,title},i)=><button key={key} className={`vark-wheel-sector sector-${key.toLowerCase()}`} onClick={()=>chooseCategory(key)} aria-label={`Explore ${title}`}><b>{key}</b><span>{title}</span></button>)}<div className="vark-wheel-centre"><BookOpen size={25}/><b>VARK</b><i>Learning</i></div></div><p className="wheel-hint">SELECT A COLOURED SECTION TO OPEN ITS CHAPTER</p><button className="book-page-forward selector-forward" type="button" onClick={()=>turnToPage("category","V","forward")} aria-label="Turn to Visual chapter">Next page <ArrowRight size={18}/></button></article>
    </>:<>
     <article className="book-page category-photo-page"><div className={`category-letter-panel category-${selectedCategory.toLowerCase()}`}><b>{selectedCategory}</b><strong>{active.title.toUpperCase()}</strong><i>{selectedCategory==="V"?"Learn through what you see.":selectedCategory==="A"?"Learn through what you hear.":selectedCategory==="R"?"Learn through reading and writing.":"Learn through doing and experience."}</i><img src={photoSet[["visual","aural","read","kin"][activeIndex]]} alt={`Real-world example related to ${active.title} preference`}/></div></article>
     <article className="book-page category-detail-page"><span className="page-number">CHAPTER 0{activeIndex+1} · VARK PREFERENCE</span><p className="page-overline">ABOUT {active.title.toUpperCase()} LEARNERS</p><h2>{categoryDetails[selectedCategory].heading}</h2><p>{categoryDetails[selectedCategory].intro}</p><h3>Key characteristics</h3><ul>{categoryDetails[selectedCategory].traits.map(x=><li key={x}>{x}</li>)}</ul><h3>Learning strategies</h3><ul>{categoryDetails[selectedCategory].strategies.map(x=><li key={x}>{x}</li>)}</ul><h3>Examples</h3><ul>{categoryDetails[selectedCategory].examples.map(x=><li key={x}>{x}</li>)}</ul><div className="category-page-nav"><button type="button" onClick={previousCategory}><ArrowRight size={16}/> Previous page</button>{activeIndex < vark.length - 1 && <button type="button" onClick={nextCategory}>Next page <ArrowRight size={16}/></button>}</div></article>
    </>}
   </div>
  </div>,document.body)}
 </section>
}

const methodStations = [
 {n:"01",title:"Data Collection",short:"Behavioural data enters the workflow.",intro:"At this station, learning-platform interactions are gathered as behavioural features: video engagement, reading activity, quiz attempts and other relevant interactions.",steps:["Learning activity sources connect","Behavioural events travel along the conveyor","Records arrive in the data store"],duration:5200},
 {n:"02",title:"Data Processing",short:"Raw records become a prepared dataset.",intro:"The collected records are checked and prepared. Duplicates and invalid entries are handled, missing values are reviewed, and useful features are prepared while self-reported VARK labels are preserved.",steps:["Raw records enter validation","Data is cleaned and transformed","Prepared features are organised"],duration:6200},
 {n:"03",title:"Machine Learning",short:"Classification models learn and are evaluated.",intro:"Prepared behavioural features and self-reported VARK labels are used to train classification models. Models are compared with an appropriate evaluation protocol before a suitable model is selected.",steps:["Prepared data enters model training","Candidate algorithms are compared","Evaluation results inform model selection"],duration:7200},
 {n:"04",title:"Explore Prediction",short:"A trained model estimates a VARK preference.",intro:"A new behavioural record is passed to the trained model. The system presents an estimated VARK preference and, where supported, confidence information with a clear explanation that predictions can be wrong.",steps:["New behavioural data enters the model","The model produces a classification estimate","The result is presented with limitations"],duration:6800}
];

function Method(){
 const [modelOpen,setModelOpen]=useState(false);
 useEffect(()=>{if(!modelOpen)return;const onKey=e=>{if(e.key==='Escape')setModelOpen(false)};document.addEventListener('keydown',onKey);document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=''}},[modelOpen]);
 return <section className="method-section section-pad" id="method">
  <div className="section-kicker">03 — THE PROCESS</div>
  <div className="method-heading"><h2>From behaviour<br/>to <em>possibility.</em></h2><p>Explore the four research stages through the interactive 2.5D VARKLearn experience. Each station demonstrates how learning-platform activity moves through the research pipeline.</p></div>
  <div className="method-model-heading"><span>INTERACTIVE 2.5D MODEL</span><p>Select the VARKLearn facility below to open the complete experience.</p></div>
  <button type="button" className="method-preview" onClick={()=>setModelOpen(true)} aria-label="Open the VARKLearn 2.5D experience full screen">
   <img src="/method-2.5d/assets/varklearn-facility-preview.webp" alt="VARKLearn research facility exterior" />
   <span className="method-preview-shade" />
   <span className="method-preview-label"><span>VARKLEARN · RESEARCH FACILITY</span><strong>Enter the experience <ArrowUpRight size={20}/></strong></span>
   <span className="method-preview-open"><Maximize2 size={19}/> Open full screen</span>
  </button>
  <div className="method-process-strip" aria-label="Four research process stages">
   {[
    ["01","Data Collection","Learning activity is gathered"],
    ["02","Data Processing","Records are cleaned and prepared"],
    ["03","Machine Learning","Classification models are trained"],
    ["04","Prediction","A VARK preference is estimated"]
   ].map(([n,title,desc],i)=><div className="method-process-step" style={{"--step":i}} key={n}>
    <span className="method-step-number">{n}</span><div><strong>{title}</strong><small>{desc}</small></div><span className="method-step-pulse" />
   </div>)}
  </div>
  {modelOpen&&<div className="method-fullscreen" role="dialog" aria-modal="true" aria-label="VARKLearn interactive 2.5D experience">
   <button type="button" className="method-fullscreen-close" onClick={()=>setModelOpen(false)} aria-label="Close experience"><X size={22}/></button>
   <iframe src="/method-2.5d/index.html" title="VARKLearn interactive 2.5D research process model" allow="autoplay; fullscreen" />
  </div>}
  <div className="method-banner"><div><span>THE PRINCIPLE</span><h3>Evidence before assumptions.</h3><p>Every prediction should be interpreted alongside data quality, model performance and study limitations.</p></div><div className="banner-symbol"><ScanEye size={68}/></div></div>
 </section>
}

function Research(){const cards=[["01","Research question","Can learning-platform behavioural data predict students’ self-reported VARK preferences?"],["02","Model comparison","Compare a majority-class baseline with multiple machine-learning classifiers."],["03","Evaluation","Use macro-F1, balanced accuracy and confusion matrices to examine performance."]];return <section className="research-section section-pad" id="research"><div className="section-kicker">04 — THE RESEARCH</div><div className="research-heading"><h2>Built around<br/><em>the evidence.</em></h2><p>We compare models using a consistent evaluation process. Results will be shown only after the dataset has been verified and experiments have been run.</p></div><div className="research-grid">{cards.map(([n,t,d])=><article className="research-card" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight size={18}/></article>)}</div><div className="metrics-note"><FlaskConical size={20}/><p><strong>No invented performance figures.</strong> Model scores, dataset size and feature counts will appear only when supported by actual experiments.</p></div></section>}

function ExploreMore(){
 const items=[
  {n:"01",title:"Learning preferences",text:"Explore the four VARK preference categories and what each one describes.",tag:"THE FRAMEWORK",icon:BookOpen,href:"#vark"},
  {n:"02",title:"Learning behaviour",text:"Understand the kinds of learning-platform interactions examined as possible model inputs.",tag:"THE DATA",icon:MousePointer2,href:"#method"},
  {n:"03",title:"Model insights",text:"Discover how classification models are compared and why evaluation matters.",tag:"THE EVIDENCE",icon:ChartNoAxesCombined,href:"#research"}
 ];
 return <section className="explore-more section-pad" id="explore-more"><div className="section-kicker">05 — EXPLORE THE PROJECT</div><div className="explore-more-heading"><h2>A closer look at<br/><em>what we explore.</em></h2><p>Discover the ideas, data and evaluation principles that shape this student-focused research project.</p></div><div className="explore-more-grid">{items.map(({n,title,text,tag,icon:Icon,href})=><article className="explore-more-card" key={n}><div className="explore-card-top"><span>{n} / {tag}</span><Icon size={23}/></div><h3>{title}</h3><p>{text}</p><a href={href}>Explore section <ArrowUpRight size={15}/></a></article>)}</div></section>
}
function ResponsibleResearch(){
 return <section className="responsible-section section-pad" id="responsible"><div className="responsible-mark"><FlaskConical size={30}/></div><div className="responsible-copy"><div className="section-kicker">06 — RESPONSIBLE RESEARCH</div><h2>Understand the model.<br/><em>Respect the learner.</em></h2><p>Learning preferences are self-reported descriptions, not fixed identities or measures of ability. Predictions should be interpreted carefully, with attention to data quality, privacy and model limitations.</p><a className="under-link" href="#contact">See project information <ArrowUpRight size={15}/></a></div><div className="responsible-side"><span>OUR COMMITMENT</span><p>Clear explanations. Responsible data use. Honest evaluation.</p></div></section>
}
function FAQ(){
 const questions=[
  ["What does VARK stand for?","VARK refers to Visual, Aural, Read/Write and Kinesthetic self-reported learning preference categories."],
  ["Does a VARK category define a student?","No. VARK describes reported preferences and should not be treated as a fixed label, ability score or measure of intelligence."],
  ["Does this project prove that matching teaching to preferences improves results?","No. This project studies whether behavioural data can predict self-reported preferences. It does not test or claim that preference-matched teaching improves academic performance."],
  ["Are model results already available?","Results will be presented only after the dataset is verified and the experiments have been completed."],
  ["Can I use the prediction as a final judgement about a learner?","No. A model prediction is experimental, may be wrong and must not be treated as a fixed identity or high-impact decision." ]
 ];
 const [opened,setOpened]=useState(0);
 return <section className="faq-section section-pad" id="faq"><div className="section-kicker">07 — COMMON QUESTIONS</div><div className="faq-layout"><h2>Good questions<br/><em>deserve clear answers.</em></h2><div className="faq-list">{questions.map(([q,a],i)=><article className={`faq-item ${opened===i?"active":""}`} key={q}><button onClick={()=>setOpened(opened===i?-1:i)}><span>{q}</span><span className="faq-toggle">{opened===i?"−":"+"}</span></button>{opened===i&&<p>{a}</p>}</article>)}</div></div></section>
}
function LegalPage({type,onClose}){
 const privacy=type==="privacy";
 return <div className="legal-overlay" role="dialog" aria-modal="true" aria-label={privacy?"Privacy Policy":"Terms and Conditions"}><div className="legal-panel"><div className="legal-top"><a className="brand" href="#home"><span className="brand-mark"><GraduationCap/></span><span>VARK<span className="brand-light">Learn</span></span></a><button className="legal-close" onClick={onClose} aria-label="Close"><X/></button></div><div className="section-kicker">VARKLEARN · PROJECT INFORMATION</div><h2>{privacy?"Privacy Policy":"Terms & Conditions"}</h2><p className="legal-updated">Student Learning Preference Classification System · Academic project</p>{privacy?<><h3>1. Information and project inputs</h3><p>This is an academic research and demonstration application. A deployed version should request only the information needed for its stated functions.</p><h3>2. Use of information</h3><p>Information entered into the application is intended to support account access, demonstration predictions and project evaluation. Do not enter sensitive personal information into demonstration fields.</p><h3>3. Research data and privacy</h3><p>Datasets used for model development should be checked for permission, appropriate use and personal identifiers. Where possible, use anonymised or de-identified records and restrict access to project data.</p><h3>4. Predictions and limitations</h3><p>Predicted VARK preferences are experimental outputs, not diagnoses, ability scores or definitive descriptions of a student. They should not be used for high-impact decisions.</p><h3>5. Contact</h3><p>For questions about this academic project, contact the project team using its officially provided contact details.</p></>:<><h3>1. Academic demonstration</h3><p>VARKLearn is an academic project created to demonstrate a machine-learning research workflow and an associated web interface.</p><h3>2. Appropriate use</h3><p>Use the application only for lawful learning, testing and demonstration. Do not attempt to disrupt the service, access another user's account or submit information you are not authorised to use.</p><h3>3. Experimental predictions</h3><p>Predictions are generated by an experimental classification model and may be incorrect. They are not professional advice and must not be treated as fixed labels about a learner.</p><h3>4. Research limitations</h3><p>Model performance depends on the dataset, its quality and the evaluation procedure. No guarantee is made that a prediction is accurate or generalises to every student or learning environment.</p><h3>5. Updates</h3><p>These terms may be updated as the academic project develops.</p></>}<div className="legal-disclaimer">Starter policy text for an academic prototype. Before public deployment, update it to reflect actual data collection, hosting, account-management practices and institution requirements, and obtain appropriate review.</div><button className="button button-green" onClick={onClose}>Close <X size={15}/></button></div></div>
}

function Statement(){return <section className="statement-section"><div className="statement-orbit"/><span>OUR RESEARCH POSITION</span><h2>Preferences are signals.<br/><i>Not labels for a person.</i></h2><p>VARK categories represent self-reported preferences. This project does not claim that matching teaching to a preference improves academic performance, or that a prediction defines a student.</p><a href="#get-started" className="button button-cream">Explore the project <ArrowUpRight size={16}/></a></section>}
function Footer({onLegal}){return <><section className="get-started section-pad" id="get-started"><div><div className="section-kicker">YOUR NEXT STEP</div><h2>Curious about<br/><em>how learning works?</em></h2></div><div className="get-started-right"><p>Explore the research, understand the VARK model and discover the machine-learning process behind this project.</p><a className="button button-green" href="#home">Back to the beginning <ArrowUpRight size={16}/></a></div></section><footer className="footer" id="contact"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><GraduationCap/></span><span>VARK<span className="brand-light">Learn</span></span></a><p>A research-based student learning preference classification project using machine learning.</p><a className="footer-mail" href="mailto:project@example.com"><Mail size={15}/> Project contact</a></div><div className="footer-links"><span>EXPLORE</span><a href="#about">About</a><a href="#vark">VARK model</a><a href="#method">Methodology</a><a href="#research">Research</a><a href="#faq">FAQs</a><a href="#responsible">Responsible research</a></div><div className="footer-links"><span>PROJECT</span><a href="#get-started">Get started</a><a href="#contact">Contact</a><button className="footer-legal-link" onClick={()=>onLegal("privacy")}>Privacy Policy <ArrowUpRight size={12}/></button><button className="footer-legal-link" onClick={()=>onLegal("terms")}>Terms &amp; Conditions <ArrowUpRight size={12}/></button><a href="#home">Back to top ↑</a></div><div className="footer-bottom"><span>© 2026 VARKLearn · Academic project</span><span>Built for learning and research</span></div></footer></>}

function AuthSheet({mode,onMode,onClose}){
 const [showPassword,setShowPassword]=useState(false);
 const [remember,setRemember]=useState(true);
 const [busy,setBusy]=useState(false);
 const isRegister=mode==="register";
 const submit=e=>{e.preventDefault();const fields=e.currentTarget.querySelectorAll("input[type=password]");if(isRegister&&fields.length===2&&fields[0].value!==fields[1].value){fields[1].setCustomValidity("Passwords do not match.");fields[1].reportValidity();fields[1].setCustomValidity("");return;}setBusy(true);setTimeout(()=>setBusy(false),500);};
 return <div className="auth-overlay" role="dialog" aria-modal="true" aria-label={isRegister?"Create VARKLearn account":"Log in to VARKLearn"} onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
  <section className="auth-panel">
   <button className="auth-close" onClick={onClose} aria-label="Close"><X size={21}/></button>
   <div className="auth-form-wrap">
    <div className="auth-kicker">VARKLEARN · RESEARCH PLATFORM</div>
    <h2>{isRegister?"Create your account":"Welcome Back!"}</h2>
    <p className="auth-subtitle">{isRegister?"Join the VARKLearn research experience.":"Log in to continue exploring the VARKLearn project."}</p>
    <form onSubmit={submit}>
     {isRegister&&<label>Full Name<input type="text" placeholder="Enter your full name" autoComplete="name" required/></label>}
     <label>Email<input type="email" placeholder="Input your email" autoComplete="email" required/></label>
     <label>Password<span className="auth-password"><input type={showPassword?"text":"password"} placeholder="Input your password" autoComplete={isRegister?"new-password":"current-password"} minLength="8" required/><button type="button" onClick={()=>setShowPassword(!showPassword)} aria-label={showPassword?"Hide password":"Show password"}><Eye size={19}/></button></span></label>
     {isRegister&&<label>Confirm Password<input type="password" placeholder="Confirm your password" autoComplete="new-password" minLength="8" required/></label>}
     {!isRegister&&<div className="auth-options"><label className="auth-remember"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> Remember Me</label><button type="button" className="auth-text-link">Forgot Password?</button></div>}
     <button className="auth-submit" type="submit">{busy?(isRegister?"Creating account…":"Logging in…"):(isRegister?"Create Account":"Login")}</button>
    </form>
    <div className="auth-divider"><span>Or continue with:</span></div>
    <button className="auth-google" type="button"><b className="google-g">G</b> Continue with Google</button>
    <p className="auth-switch">{isRegister?"Already have an account?":"Don’t have an account?"} <button onClick={()=>onMode(isRegister?"login":"register")}>{isRegister?"Login":"Sign up here"}</button></p>
   </div>
  </section>
 </div>
}


const VARK_HERO_VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";
function AuthPage({initialMode="login"}){
 const [mode,setMode]=useState(initialMode);
 const [showPassword,setShowPassword]=useState(false);
 const [remember,setRemember]=useState(true);
 const [accountType,setAccountType]=useState("student");
 const [message,setMessage]=useState("");
 const isRegister=mode==="register";
 const switchMode=next=>{setMode(next);setMessage("");window.history.replaceState({}, "", next==="register"?"/register":"/login");};
 const [busy,setBusy]=useState(false);
 const submit=async e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const pass=form.querySelector('input[name="password"]');
  const confirm=form.querySelector('input[name="confirmPassword"]');
  if(isRegister && pass?.value!==confirm?.value){confirm.setCustomValidity("Passwords do not match.");confirm.reportValidity();confirm.setCustomValidity("");return;}
  setBusy(true);setMessage("");
  const payload={email:form.elements.email.value,password:pass.value};
  if(!isRegister)payload.account_type=accountType;
  if(isRegister)payload.full_name=form.elements.fullName.value;
  try{
   const response=await fetch("/api/auth/"+(isRegister?"register":"login"),{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify(payload)});
   const result=await response.json();
   if(!response.ok)throw new Error(result.error||"Unable to complete request");
   if(isRegister){setMessage("Account created successfully. Please log in.");setMode("login");window.history.replaceState({}, "", "/login");}
   else{
    const role=result.user?.role||"student";
    window.location.href=role==="student"?"/student/dashboard":"/admin/dashboard";
   }
  }catch(error){setMessage(error.message||"Unable to connect to VARKLearn server. Make sure Flask is running.");}
  finally{setBusy(false);}
 };
 return <main className="auth-page">
  <section className="auth-visual">
   <video className="auth-visual-video" autoPlay muted loop playsInline preload="auto" poster={photoSet.hero}>
    <source src={VARK_HERO_VIDEO} type="video/mp4"/>
   </video>
   <div className="auth-visual-shade"/>
   <a className="auth-back" href="/" onClick={e=>{e.preventDefault();window.location.href="/";}}>← Back to Website</a>
   <a className="auth-brand" href="/" onClick={e=>{e.preventDefault();window.location.href="/";}}><span className="auth-brand-mark"><GraduationCap size={23}/></span><span>VARK<span>Learn</span></span></a>
   <div className="auth-pitch">
    <div className="auth-pitch-kicker">A RESEARCH-LED LEARNING EXPERIENCE</div>
    <h1>{isRegister?<>Start exploring<br/><em>how students learn.</em></>:<>Understand how<br/><em>students learn.</em></>}</h1>
    <p>{isRegister?"Join the VARKLearn research experience and explore how learning-platform behaviour relates to self-reported VARK preferences.":"Exploring whether learning-platform behaviour can help predict students’ self-reported VARK preferences through machine learning."}</p>
    <div className="auth-dots"><i/><b/><b/></div>
   </div>
  </section>
  <section className="auth-card-side">
   <div className="auth-card">
    <a className="auth-card-back-mobile" href="/" onClick={e=>{e.preventDefault();window.location.href="/";}}>← Back to Website</a>
    <div className="auth-card-kicker">VARKLEARN · RESEARCH PLATFORM</div>
    <h2>{isRegister?"Create your account":"Welcome Back!"}</h2>
    <p className="auth-card-sub">{isRegister?"Join the VARKLearn research experience.":"Log in to continue exploring the VARKLearn project."}</p>
    <form className="auth-form" onSubmit={submit}>
     {isRegister&&<label>Full Name<input name="fullName" type="text" placeholder="Enter your full name" autoComplete="name" required/></label>}
     {!isRegister&&<div className="auth-account-type" role="group" aria-label="Choose account type">
       <button type="button" className={accountType==="student"?"selected":""} onClick={()=>{setAccountType("student");setMessage("");}}><GraduationCap size={18}/> Student</button>
       <button type="button" className={accountType==="admin"?"selected":""} onClick={()=>{setAccountType("admin");setMessage("");}}><span aria-hidden="true">◇</span> Administrator</button>
     </div>}
     <label>Email<input name="email" type="email" placeholder="Input your email" autoComplete="email" required/></label>
     <label>Password<span className="auth-input-with-icon"><input name="password" type={showPassword?"text":"password"} placeholder="Input your password" autoComplete={isRegister?"new-password":"current-password"} minLength="8" required/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"}><Eye size={19}/></button></span></label>
     {isRegister&&<label>Confirm Password<input name="confirmPassword" type="password" placeholder="Confirm your password" autoComplete="new-password" minLength="8" required/></label>}
     {!isRegister&&<div className="auth-form-options"><label className="auth-check"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> Remember Me</label><button type="button" className="auth-forgot" onClick={()=>setMessage("Password reset will be available after authentication is connected.")}>Forgot Password?</button></div>}
     <button className="auth-primary" type="submit">{busy?(isRegister?"Creating account…":"Logging in…"):(isRegister?"Create Account":"Login")}</button>
    </form>
    <div className="auth-or"><span>Or continue with:</span></div>
    <div className="auth-google auth-google-disabled" aria-label="Google sign-in is not configured"><b>G</b> Google sign-in is not configured</div>
    {message&&<p className="auth-feedback" role="status">{message}</p>}
    <p className="auth-switch-line">{isRegister?"Already have an account?":"Don’t have an account?"} <button type="button" onClick={()=>switchMode(isRegister?"login":"register")}>{isRegister?"Login":"Sign up here"}</button></p>
   </div>
  </section>
 </main>;
}

function DashboardPage(){
 const [user,setUser]=useState(null),[data,setData]=useState(null),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const [loading,setLoading]=useState(true),[activeView,setActiveView]=useState("overview");
 const [activities,setActivities]=useState([]),[calendar,setCalendar]=useState({days:[],current_streak:0});
 const [students,setStudents]=useState([]),[staff,setStaff]=useState([]),[roles,setRoles]=useState([]);
 const [analytics,setAnalytics]=useState(null),[metrics,setMetrics]=useState([]),[audit,setAudit]=useState([]);
 const [activityTitle,setActivityTitle]=useState(""),[activityType,setActivityType]=useState("video"),[duration,setDuration]=useState("0");
 const [studentForm,setStudentForm]=useState({full_name:"",email:"",password:""}),[staffForm,setStaffForm]=useState({full_name:"",email:"",password:"",role:"data_analyst"});
 const [search,setSearch]=useState(""),[assessmentAnswers,setAssessmentAnswers]=useState({}),[assessmentResult,setAssessmentResult]=useState(null),[assessmentHistory,setAssessmentHistory]=useState([]);
 const [predictionFeatures,setPredictionFeatures]=useState({vle1:"0",vle2:"0",vle3:"0",vle4:"0",vle5:"0",vle6:"0",vle7:"0",vle8:"0",vle9:"0"}),[predictionResult,setPredictionResult]=useState(null),[predictionBusy,setPredictionBusy]=useState(false);
 const isStudent=window.location.pathname==="/student/dashboard";
 const api=async(url,options={})=>{
  const r=await fetch(url,{credentials:"include",cache:"no-store",...options,headers:{"Content-Type":"application/json",...(options.headers||{})}});
  const d= r.status===204?{}:await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(d.error||`Request failed (${r.status})`);
  return d;
 };
 const load=async()=>{
  setError("");
  try{
   const me=await api("/api/auth/me");setUser(me.user);
   if(me.user.role==="student"&&!isStudent){window.location.replace("/student/dashboard");return;}
   if(me.user.role!=="student"&&isStudent){window.location.replace("/admin/dashboard");return;}
   if(isStudent){
    const [dash,act,cal,ass]=await Promise.all([
     api("/api/student/dashboard"),api("/api/student/activity"),api("/api/student/activity-calendar"),api("/api/student/assessment")
    ]);
    setData(dash);setActivities(act.activities||[]);setCalendar(cal);setAssessmentHistory(ass.assessments||[]);
   }else{
    const dash=await api("/api/admin/dashboard");setData(dash);
   }
  }catch(e){setError(e.message);if(/Authentication required/.test(e.message))window.location.replace("/login");}
  finally{setLoading(false);}
 };
 useEffect(()=>{load()},[]);
 const loadView=async(view)=>{
  setError("");setNotice("");
  try{
   if(view==="students"){const d=await api("/api/admin/students");setStudents(d.students||[]);}
   if(view==="staff"){const d=await api("/api/admin/users");setStaff(d.users||[]);}
   if(view==="access"){const d=await api("/api/admin/roles");setRoles(d.roles||[]);}
   if(view==="analytics"){const [a,m]=await Promise.all([api("/api/admin/analytics/summary"),api("/api/admin/model-metrics")]);setAnalytics(a);setMetrics(m.metrics||[]);}
   if(view==="reports"){const [a,l]=await Promise.all([api("/api/admin/analytics"),api("/api/admin/audit-trail").catch(()=>({logs:[]}))]);setAnalytics(a);setAudit(l.logs||[]);}
   if(view==="learning"){const [a,p]=await Promise.all([api("/api/student/assessment"),api("/api/student/prediction")]);setAssessmentHistory(a.assessments||[]);setAssessmentResult(a.assessments?.[0]||null);setPredictionResult(p.predictions?.[0]||null);}
   if(view==="activity"){const [a,c]=await Promise.all([api("/api/student/activity"),api("/api/student/activity-calendar")]);setActivities(a.activities||[]);setCalendar(c);}
  }catch(e){setError(e.message);}
 };
 const changeView=(view)=>{setActiveView(view);if(view!=="overview")loadView(view);};
 const logout=async()=>{try{await api("/api/auth/logout",{method:"POST"})}finally{window.location.replace("/login")}};
 const addActivity=async e=>{e.preventDefault();try{await api("/api/student/activity",{method:"POST",body:JSON.stringify({activity_type:activityType,title:activityTitle,duration_seconds:Number(duration)})});setActivityTitle("");setNotice("Learning activity saved.");await load();}catch(e){setError(e.message)}};
 const submitAssessment=async e=>{
  e.preventDefault();const scores={Visual:0,Aural:0,"Read/Write":0,Kinesthetic:0};
  Object.values(assessmentAnswers).forEach(v=>{if(scores[v]!==undefined)scores[v]++});
  const max=Math.max(...Object.values(scores));const winners=Object.keys(scores).filter(k=>scores[k]===max&&max>0);
  const preference=winners.length>1?"Multimodal":winners[0];
  if(!preference){setError("Please answer all questions before submitting.");return;}
  try{await api("/api/student/assessment",{method:"POST",body:JSON.stringify({answers:assessmentAnswers,self_reported_preference:preference})});setAssessmentResult({self_reported_preference:preference,scores});setNotice("Your self-reported VARK preference has been saved.");await loadView("learning");}
  catch(e){setError(e.message)}
 };
 const generatePrediction=async e=>{
  e.preventDefault();setError("");setNotice("");setPredictionBusy(true);
  try{
   const features=Object.fromEntries(Object.entries(predictionFeatures).map(([k,v])=>[k,Number(v)]));
   const result=await api("/api/student/predict",{method:"POST",body:JSON.stringify({features})});
   setPredictionResult(result);setNotice("Experimental VARK prediction generated and saved to your account.");
  }catch(e){setError(e.message)}finally{setPredictionBusy(false)}
 };
 const createStudent=async e=>{e.preventDefault();try{await api("/api/admin/students",{method:"POST",body:JSON.stringify(studentForm)});setStudentForm({full_name:"",email:"",password:""});setNotice("Student account created.");loadView("students");load();}catch(e){setError(e.message)}};
 const createStaff=async e=>{e.preventDefault();try{await api("/api/admin/users",{method:"POST",body:JSON.stringify(staffForm)});setStaffForm({full_name:"",email:"",password:"",role:"data_analyst"});setNotice("Staff account created. Share the temporary password securely.");loadView("staff");}catch(e){setError(e.message)}};
 const toggleStatus=async(id,active)=>{try{await api(`/api/admin/users/${id}/status`,{method:"PATCH",body:JSON.stringify({is_active:!active})});setNotice("Account status updated.");loadView(activeView);}catch(e){setError(e.message)}};
 const changeRole=async(id,role)=>{try{await api(`/api/admin/users/${id}/role`,{method:"PATCH",body:JSON.stringify({role})});setNotice("Role updated.");loadView(activeView);}catch(e){setError(e.message)}};
 const downloadReport=async()=>{try{const r=await fetch("/api/admin/report.csv",{credentials:"include"});if(!r.ok){const d=await r.json();throw new Error(d.error||"Could not export report")}const blob=await r.blob();const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="varklearn_student_report.csv";a.click();URL.revokeObjectURL(url);}catch(e){setError(e.message)}};
 if(loading)return <main className="vl-dashboard"><div className="vl-loading"><div className="vl-loading-mark"><GraduationCap/></div><p>Preparing your VARKLearn space…</p></div></main>;
 const studentNav=[["overview","Overview",LayoutDashboard],["learning","VARK assessment",Brain],["activity","Activity & progress",Activity]];
 const adminNav=[["overview","Overview",LayoutDashboard],["students","Students",Users],["staff","Staff accounts",UserRound],["analytics","Learning analytics",ChartNoAxesCombined],["access","Roles & access",ShieldCheck],["reports","Reports & audit",FileText]];
 const nav=isStudent?studentNav:adminNav;
 const titles={overview:isStudent?"Your learning overview":"Organization overview",learning:"VARK assessment & results",activity:"Activity & progress",students:"Student management",staff:"Staff account management",analytics:"Learning analytics",access:"Roles & permissions",reports:"Reports & audit trail"};
 const questions=[
  ["When starting a new topic, what helps you most?",["Visual","Aural","Read/Write","Kinesthetic"]],
  ["When remembering instructions, you prefer to…",["Visual","Aural","Read/Write","Kinesthetic"]],
  ["Which resource would you naturally choose first?",["Visual","Aural","Read/Write","Kinesthetic"]],
  ["When solving a problem, you prefer to…",["Visual","Aural","Read/Write","Kinesthetic"]],
  ["How do you prefer to revise a difficult concept?",["Visual","Aural","Read/Write","Kinesthetic"]],
  ["Which activity feels most useful when exploring a new idea?",["Visual","Aural","Read/Write","Kinesthetic"]],
  ["When explaining something to another person, you tend to use…",["Visual","Aural","Read/Write","Kinesthetic"]],
  ["Which learning activity would you choose?",["Visual","Aural","Read/Write","Kinesthetic"]]
 ];
 const permissionNames={"dashboard.view":"Dashboard","students.view":"View students","students.manage":"Manage students","students.deactivate":"Deactivate accounts","staff.view":"View staff","staff.manage":"Manage staff","roles.view":"View roles","roles.assign":"Assign roles","analytics.view":"Analytics","reports.export":"Export reports","assessments.manage":"Manage assessments","model_metrics.view":"Model metrics","audit.view":"Audit logs","activity.own":"Own activity","assessment.own":"Own assessment","profile.own":"Own profile"};
 return <main className={`vl-dashboard vl-dashboard-shell ${isStudent?"is-student":"is-admin"}`}>
  <aside className="vl-sidebar"><a className="vl-side-brand" href="/"><span className="brand-mark"><GraduationCap/></span><span>VARK<span className="brand-light">Learn</span></span></a><div className="vl-side-label">{isStudent?"LEARNING SPACE":"COLLEGE ADMINISTRATION"}</div><nav className="vl-side-nav">{nav.map(([id,label,Icon])=><button key={id} className={activeView===id?"active":""} onClick={()=>changeView(id)}><Icon size={17}/><span>{label}</span>{activeView===id&&<i/>}</button>)}</nav><div className="vl-sidebar-bottom"><div className="vl-help-card"><span className="vl-help-icon"><CircleHelp size={17}/></span><b>{isStudent?"Your learning space":"College control centre"}</b><p>{isStudent?"Track your learning and reflect on your preferences.":"Manage college accounts and review verified learning records."}</p></div><button className="vl-side-logout" onClick={logout}><LogOut size={16}/> Log out</button></div></aside>
  <section className="vl-workspace"><header className="vl-topbar"><div className="vl-breadcrumb"><span>VARKLearn</span><ChevronRight size={14}/><b>{isStudent?"Student space":"Administration"}</b></div><nav className="ref-top-nav">{nav.map(([id,label,Icon])=><button key={id} className={activeView===id?"active":""} onClick={()=>changeView(id)}>{label}</button>)}</nav><div className="vl-top-actions"><span className="vl-user-label">{user?.full_name} <small>{user?.role_name}</small></span><a className="vl-avatar-link" href="/profile" aria-label="My profile"><UserRound size={18}/></a></div></header>
   <div className="vl-content"><div className="vl-page-heading"><div><div className="section-kicker">{isStudent?"YOUR PERSONAL LEARNING SPACE":"COLLEGE LEARNING PLATFORM"}</div><h1>{titles[activeView]}</h1><p>{isStudent?`Welcome back, ${user?.full_name}. Your learning records stay private to your account.`:`Welcome, ${user?.full_name}. Available controls depend on your assigned permissions.`}</p></div><a className="vl-profile-shortcut" href="/profile"><UserRound size={16}/> My profile</a></div>
    {error&&<p className="vl-error" role="alert">{error}</p>}{notice&&<p className="vl-notice" role="status">{notice}</p>}
    {isStudent&&activeView==="overview"&&<div className="ref-dashboard-grid student-ref-grid">
      <section className="ref-column">
       <div className="ref-panel"><div className="ref-panel-head"><div><h2>Your learning week</h2><p>Based on activities you have recorded</p></div><CalendarDays size={20}/></div>
        <div className="ref-stat-line"><span>Activities completed</span><b>{data?.activity_count??0}</b></div>
        <div className="ref-stat-line"><span>Learning time</span><b>{Math.round((data?.total_learning_seconds??0)/60)} min</b></div>
        <div className="ref-stat-line"><span>Active days</span><b>{calendar.active_days??data?.active_days??0}</b></div>
        <div className="ref-stat-line"><span>Current streak</span><b>{calendar.current_streak??0} days</b></div>
       </div>
       <div className="ref-panel"><div className="ref-panel-head"><div><h2>Activity calendar</h2><p>Last 365 days</p></div><CalendarDays size={20}/></div><div className="vl-calendar-grid">{(calendar.days||[]).map(d=><span key={d.date} title={`${d.date}: ${d.count} activities`} className="vl-calendar-day" style={{opacity:Math.min(.18+d.count*.2,1)}}/>)}</div><p className="ref-muted">Each mark represents a day with a saved learning activity.</p></div>
      </section>
      <section className="ref-column">
       <div className="ref-feature-panel"><div className="ref-feature-photo" style={{backgroundImage:`url(${photoSet.hero})`}}/><div className="ref-feature-copy"><span className="ref-kicker">YOUR NEXT STEP</span><h2>Explore your learning preferences</h2><p>Complete the project questionnaire to record your self-reported VARK preferences.</p><button className="ref-action" onClick={()=>changeView("learning")}>Open VARK assessment <ArrowRight size={15}/></button></div></div>
       <div className="ref-panel"><div className="ref-panel-head"><div><h2>Recent learning activity</h2><p>Your latest saved records</p></div><Activity size={20}/></div>{(data?.activities||[]).slice(0,4).length?(data.activities||[]).slice(0,4).map(a=><div className="ref-list-row" key={a.id}><span className="ref-list-icon"><BookOpen size={16}/></span><div><b>{a.title}</b><small>{a.type} · {new Date(a.occurred_at).toLocaleDateString()}</small></div><strong>{Math.round(a.duration_seconds/60)}m</strong></div>):<div className="ref-empty">No learning activity recorded yet.</div>}</div>
      </section>
      <section className="ref-column">
       <div className="ref-panel"><div className="ref-panel-head"><div><h2>Record an activity</h2><p>Save a completed learning task</p></div><Plus size={20}/></div><form className="ref-activity-form" onSubmit={addActivity}><label>Activity type<select value={activityType} onChange={e=>setActivityType(e.target.value)}><option value="video">Video</option><option value="reading">Reading</option><option value="quiz">Quiz</option><option value="interaction">Interaction</option><option value="other">Other</option></select></label><label>Activity title<input value={activityTitle} onChange={e=>setActivityTitle(e.target.value)} placeholder="e.g. Data structures lecture" required maxLength={180}/></label><label>Duration (seconds)<input type="number" min="0" max="86400" value={duration} onChange={e=>setDuration(e.target.value)}/></label><button className="ref-action" type="submit">Save activity <ArrowRight size={15}/></button></form></div>
       <div className="ref-panel ref-highlight-panel"><span className="ref-kicker">YOUR RECORDS</span><h2>Private to your account</h2><p>Your learning activity and self-reported assessment are visible to you and used for authorised college-level analysis.</p></div>
      </section>
     </div>}
    {isStudent&&activeView==="activity"&&<><div className="vl-surface"><div className="vl-card-heading"><h2>Activity history</h2><span>{activities.length} recent records</span></div>{activities.length?activities.map(a=><div className="vl-recent-row" key={a.id}><div><b>{a.title}</b><span>{a.type} · {new Date(a.occurred_at).toLocaleString()}</span></div><strong>{Math.round(a.duration_seconds/60)} min</strong></div>):<p>No activities recorded yet.</p>}</div><div className="vl-surface"><h2>365-day activity calendar</h2><div className="vl-calendar-grid">{(calendar.days||[]).map(d=><span key={d.date} title={`${d.date}: ${d.count}`} className="vl-calendar-day"/>)}</div></div></>}
    {isStudent&&activeView==="learning"&&<><div className="vl-surface"><span className="vl-card-kicker">RESEARCH MODEL — EXPERIMENTAL</span><h2>Behaviour-based VARK prediction</h2><p>Enter the nine weekly online interaction counts using the same counting method as the research dataset. Do not enter marks, grades or questionnaire scores. These values are currently entered manually; they are not automatically derived from the activity log.</p><form className="vl-assessment-form" onSubmit={generatePrediction}><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:"12px"}}>{Array.from({length:9},(_,i)=>{const key=`vle${i+1}`;return <label key={key} style={{display:"grid",gap:"6px",fontWeight:600}}>Week {i+1}<input type="number" min="0" max="1000000" step="1" required value={predictionFeatures[key]} onChange={e=>setPredictionFeatures(v=>({...v,[key]:e.target.value}))}/></label>})}</div><button className="button button-green" type="submit" disabled={predictionBusy}>{predictionBusy?"Generating prediction…":"Generate experimental prediction"}</button></form></div>{predictionResult&&<div className="vl-surface"><span className="vl-card-kicker">SAVED MODEL OUTPUT</span><h2>Experimental prediction</h2><h3>{predictionResult.prediction||predictionResult.predicted_preference}</h3><div className="vl-table-wrap"><table className="vl-data-table"><thead><tr><th>VARK indicator</th><th>Model output</th></tr></thead><tbody>{["Visual","Aural","Read/Write","Kinesthetic"].map(label=><tr key={label}><td>{label}</td><td>{(predictionResult.outputs?.[label]??predictionResult.probabilities?.outputs?.[label])?"Selected":"Not selected"}</td></tr>)}</tbody></table></div><p>This is an experimental estimate from the research model, not a questionnaire result, diagnosis or fixed learning identity. No confidence percentages are provided.</p></div>}<div className="vl-surface"><span className="vl-card-kicker">SELF-REFLECTION QUESTIONNAIRE</span><h2>Explore your VARK preferences</h2><p>This short project questionnaire is for reflection and data collection. It is not presented as the official VARK inventory or a validated diagnostic test.</p><form className="vl-assessment-form" onSubmit={submitAssessment}>{questions.map((q,i)=><fieldset key={i}><legend>{i+1}. {q[0]}</legend><div className="vl-choice-grid">{q[1].map(choice=><label key={choice}><input type="radio" name={`q${i}`} checked={assessmentAnswers[i]===choice} onChange={()=>setAssessmentAnswers(a=>({...a,[i]:choice}))}/>{choice}</label>)}</div></fieldset>)}<button className="button button-green" type="submit" disabled={Object.keys(assessmentAnswers).length!==questions.length}>Submit self-report</button></form></div>{assessmentResult&&<div className="vl-surface"><h2>Your self-reported result</h2><h3>{assessmentResult.self_reported_preference}</h3><p>This result reflects your answers to this project questionnaire. It is not an ML prediction.</p></div>}<div className="vl-surface"><h2>Previous self-reported assessments</h2>{assessmentHistory.length?assessmentHistory.map(a=><div className="vl-recent-row" key={a.id}><b>{a.self_reported_preference||"Not scored"}</b><span>{new Date(a.completed_at).toLocaleString()}</span></div>):<p>No assessment submitted yet.</p>}</div></>}
    {!isStudent&&activeView==="overview"&&<div className="ref-dashboard-grid admin-ref-grid">
      <section className="ref-column">
       <div className="ref-panel"><div className="ref-panel-head"><div><h2>College overview</h2><p>Verified database totals</p></div><Users size={20}/></div>
        <div className="ref-stat-line"><span>Total students</span><b>{data?.total_students??0}</b></div>
        <div className="ref-stat-line"><span>Students logged in today</span><b>{data?.students_logged_in_today??0}</b></div>
        <div className="ref-stat-line"><span>Activities recorded today</span><b>{data?.activities_today??0}</b></div>
       </div>
       <div className="ref-panel"><div className="ref-panel-head"><div><h2>Role distribution</h2><p>Accounts by assigned role</p></div><ShieldCheck size={20}/></div>{(data?.role_counts||[]).map(r=><div className="ref-stat-line" key={r.role}><span>{r.role}</span><b>{r.count}</b></div>)}{!(data?.role_counts||[]).length&&<div className="ref-empty">No account records available.</div>}</div>
      </section>
      <section className="ref-column">
       <div className="ref-feature-panel"><div className="ref-feature-photo admin-feature-photo"/><div className="ref-feature-copy"><span className="ref-kicker">COLLEGE LEARNING PLATFORM</span><h2>Monitor learning activity across the college</h2><p>Review verified student records, analyse activity patterns and manage authorised accounts.</p><button className="ref-action" onClick={()=>changeView("students")}>Manage students <ArrowRight size={15}/></button></div></div>
       <div className="ref-panel"><div className="ref-panel-head"><div><h2>Administration shortcuts</h2><p>Open the tools available to your role</p></div><Settings size={20}/></div><div className="ref-shortcut-list"><button onClick={()=>changeView("students")}><Users size={16}/> Student directory <ArrowRight size={14}/></button><button onClick={()=>changeView("staff")}><UserRound size={16}/> Staff accounts <ArrowRight size={14}/></button><button onClick={()=>changeView("access")}><ShieldCheck size={16}/> Roles & access <ArrowRight size={14}/></button></div></div>
      </section>
      <section className="ref-column">
       <div className="ref-panel"><div className="ref-panel-head"><div><h2>This week</h2><p>Daily activity calendar</p></div><CalendarDays size={20}/></div><div className="ref-week-strip">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i)=><div key={d}><small>{d}</small><b>—</b></div>)}</div><p className="ref-muted">Daily breakdown becomes available in Learning Analytics when activity records are present.</p></div>
       <div className="ref-panel ref-highlight-panel"><span className="ref-kicker">DATA INTEGRITY</span><h2>No invented statistics</h2><p>Dashboard totals are read from the connected database. Empty states mean no records have been collected yet.</p></div>
      </section>
     </div>}
    {!isStudent&&activeView==="students"&&<><div className="vl-surface"><h2>Create student account</h2><form className="vl-inline-form" onSubmit={createStudent}><input placeholder="Full name" value={studentForm.full_name} onChange={e=>setStudentForm({...studentForm,full_name:e.target.value})} required/><input type="email" placeholder="Email" value={studentForm.email} onChange={e=>setStudentForm({...studentForm,email:e.target.value})} required/><input type="password" placeholder="Initial password (8+ chars)" value={studentForm.password} onChange={e=>setStudentForm({...studentForm,password:e.target.value})} minLength="8" required/><button className="button button-green">Create student</button></form></div><div className="vl-surface"><div className="vl-card-heading"><h2>Student directory</h2><input className="vl-search" placeholder="Search name or email" value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="vl-table-wrap"><table className="vl-data-table"><thead><tr><th>Student</th><th>Email</th><th>Status</th><th>Joined</th><th>Action</th></tr></thead><tbody>{students.filter(x=>(x.full_name+x.email).toLowerCase().includes(search.toLowerCase())).map(x=><tr key={x.id}><td>{x.full_name}</td><td>{x.email}</td><td>{x.is_active?"Active":"Inactive"}</td><td>{new Date(x.created_at).toLocaleDateString()}</td><td><button className="vl-small-action" onClick={()=>toggleStatus(x.id,x.is_active)}>{x.is_active?"Deactivate":"Activate"}</button></td></tr>)}</tbody></table>{!students.length&&<p>No student accounts found.</p>}</div></div></>}
    {!isStudent&&activeView==="staff"&&<><div className="vl-surface"><h2>Create staff account</h2><form className="vl-inline-form" onSubmit={createStaff}><input placeholder="Full name" value={staffForm.full_name} onChange={e=>setStaffForm({...staffForm,full_name:e.target.value})} required/><input type="email" placeholder="Email" value={staffForm.email} onChange={e=>setStaffForm({...staffForm,email:e.target.value})} required/><input type="password" placeholder="Temporary password (12+ chars)" value={staffForm.password} onChange={e=>setStaffForm({...staffForm,password:e.target.value})} minLength="12" required/><select value={staffForm.role} onChange={e=>setStaffForm({...staffForm,role:e.target.value})}><option value="data_analyst">Data Analyst</option><option value="department_manager">Department Manager</option><option value="academic_coordinator">Academic Coordinator</option><option value="support_operator">Support Operator</option><option value="organization_admin">Organization Administrator</option></select><button className="button button-green">Create staff</button></form><p className="vl-footnote">Only the Platform Owner can create an Organization Administrator. New staff accounts must change their temporary password after first login (password-change workflow still needs deployment).</p></div><div className="vl-surface"><h2>Staff directory</h2>{staff.map(x=><div className="vl-recent-row" key={x.id}><div><b>{x.full_name}</b><span>{x.email} · {x.role_name}</span></div><strong>{x.is_active?"Active":"Inactive"}</strong><button className="vl-small-action" onClick={()=>toggleStatus(x.id,x.is_active)}>Change status</button></div>)}</div></>}
    {!isStudent&&activeView==="analytics"&&<><div className="vl-surface"><h2>Last 30 days</h2>{(analytics?.daily||[]).map(d=><div className="vl-bar-row" key={d.date}><span>{new Date(d.date).toLocaleDateString(undefined,{month:"short",day:"numeric"})}</span><div><i style={{width:`${Math.min(100,(d.activities/Math.max(1,...(analytics.daily||[]).map(x=>x.activities)))*100)}%`}}/></div><b>{d.activities}</b></div>)}</div><div className="vl-surface"><h2>Activity type breakdown</h2>{(analytics?.activity_types||[]).map(x=><div className="vl-recent-row" key={x.type}><b>{x.type}</b><strong>{x.count}</strong></div>)}</div><div className="vl-surface"><h2>Machine-learning evaluation metrics</h2>{metrics.length?<div className="vl-table-wrap"><table className="vl-data-table"><thead><tr><th>Model</th><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1</th><th>Evaluated</th></tr></thead><tbody>{metrics.map((m,i)=><tr key={i}><td>{m.model_name}</td><td>{m.accuracy??"—"}</td><td>{m.precision??"—"}</td><td>{m.recall??"—"}</td><td>{m.f1_score??"—"}</td><td>{new Date(m.evaluated_at).toLocaleDateString()}</td></tr>)}</tbody></table></div>:<p>No measured model metrics have been uploaded. No sample scores are displayed.</p>}</div></>}
    {!isStudent&&activeView==="access"&&<div className="vl-surface"><h2>Role & permission matrix</h2><p>Role permissions are enforced by Flask on every protected API. Platform Owner has full access; other roles receive limited grants.</p>{roles.map(r=><article className="vl-role-card" key={r.name}><div className="vl-card-heading"><div><b>{r.display_name}</b><p>{r.description}</p></div><span>{r.permissions.length} permissions</span></div><div className="vl-permission-chips">{r.permissions.map(p=><span key={p} title={permissionNames[p]||p}>{permissionNames[p]||p}</span>)}</div></article>)}</div>}
    {!isStudent&&activeView==="reports"&&<><div className="vl-surface"><h2>Verified student activity report</h2><p>Export the current database records as CSV. The export contains account and recorded activity counts, not invented sample statistics.</p><button className="button button-green" onClick={downloadReport}><FileText size={16}/> Export student report (CSV)</button></div><div className="vl-surface"><h2>Recent audit trail</h2>{audit.length?audit.map(a=><div className="vl-recent-row" key={a.id}><div><b>{a.action}</b><span>Actor {a.actor_user_id??"system"} · Target {a.target_user_id??"—"}</span></div><small>{new Date(a.created_at).toLocaleString()}</small></div>):<p>No audit records available or your account does not have audit permission.</p>}</div></>}
   </div>
  </section>
 </main>;
}

function ProfilePage(){
 const [user,setUser]=useState(null),[profile,setProfile]=useState(null),[fullName,setFullName]=useState(""),[message,setMessage]=useState(""),[messageType,setMessageType]=useState("success");
 const [busy,setBusy]=useState(true),[saving,setSaving]=useState(false),[passwordBusy,setPasswordBusy]=useState(false),[currentPassword,setCurrentPassword]=useState(""),[newPassword,setNewPassword]=useState(""),[confirmPassword,setConfirmPassword]=useState("");
 useEffect(()=>{fetch("/api/profile",{credentials:"include"}).then(async r=>{if(!r.ok){if(r.status===401)window.location.replace("/login");throw new Error("Could not load your profile.");}const d=await r.json();setUser(d.user);setProfile(d);setFullName(d.user.full_name);}).catch(e=>{setMessage(e.message);setMessageType("error")}).finally(()=>setBusy(false));},[]);
 const save=async e=>{e.preventDefault();setMessage("");setSaving(true);try{const r=await fetch("/api/profile",{method:"PATCH",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({full_name:fullName})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not update profile");setUser(d.user);setProfile(v=>({...v,user:d.user}));setFullName(d.user.full_name);setMessage("Your profile details have been updated.");setMessageType("success");}catch(err){setMessage(err.message);setMessageType("error")}finally{setSaving(false)}};
 const savePassword=async e=>{e.preventDefault();setMessage("");if(newPassword!==confirmPassword){setMessage("New password and confirmation do not match.");setMessageType("error");return;}setPasswordBusy(true);try{const r=await fetch("/api/profile/password",{method:"PATCH",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:currentPassword,new_password:newPassword})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not change password");setCurrentPassword("");setNewPassword("");setConfirmPassword("");setMessage(d.message||"Password changed successfully.");setMessageType("success");}catch(err){setMessage(err.message);setMessageType("error")}finally{setPasswordBusy(false)}};
 const logout=async()=>{try{await fetch("/api/auth/logout",{method:"POST",credentials:"include"})}finally{window.location.replace("/login")}};
 const initials=(user?.full_name||"V").split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join("");
 if(busy)return <main className="vl-dashboard"><div className="vl-loading"><div className="vl-loading-mark"><GraduationCap/></div><p>Preparing your profile…</p></div></main>;
 return <main className="vl-dashboard vl-profile-page"><header className="vl-profile-topbar"><a className="brand" href="/"><span className="brand-mark"><GraduationCap/></span><span>VARK<span className="brand-light">Learn</span></span></a><div className="vl-header-actions"><a className="button button-outline button-small" href={user?.role==="student"?"/student/dashboard":"/admin/dashboard"}><LayoutDashboard size={15}/> Dashboard</a><button className="button button-outline button-small" onClick={logout}><LogOut size={15}/> Log out</button></div></header>
 <section className="vl-profile-main vl-profile-layout"><div className="vl-profile-heading"><div><div className="section-kicker">VARKLEARN · ACCOUNT CENTRE</div><h1>My profile</h1><p>Manage your personal details, account information and security.</p></div><span className="vl-account-status"><i/> Account active</span></div>
 <div className="vl-profile-overview"><section className="vl-profile-identity-card"><div className="vl-profile-avatar-large">{initials}</div><div className="vl-profile-identity"><span className="vl-profile-eyebrow">YOUR VARKLEARN ACCOUNT</span><h2>{user?.full_name}</h2><p>{user?.email}</p><span className="vl-profile-role"><ShieldCheck size={13}/>{user?.role_name}</span></div><div className="vl-profile-id"><small>ACCOUNT ID</small><b>VL-{String(user?.id||"").padStart(5,"0")}</b></div></section>
 <div className="vl-profile-stat-grid"><article><span><CalendarDays size={16}/></span><small>Member since</small><b>{profile?.created_at?new Date(profile.created_at).toLocaleDateString(undefined,{month:"short",year:"numeric"}):"—"}</b></article><article><span><Clock3 size={16}/></span><small>Last sign in</small><b>{profile?.last_login_at?new Date(profile.last_login_at).toLocaleDateString(undefined,{day:"2-digit",month:"short",year:"numeric"}):"Not available"}</b></article><article><span><ShieldCheck size={16}/></span><small>Account role</small><b>{user?.role_name||"—"}</b></article></div></div>
 <div className="vl-profile-content-grid"><section className="vl-profile-panel"><div className="vl-profile-panel-heading"><span className="vl-profile-panel-icon"><UserRound size={18}/></span><div><h2>Personal information</h2><p>Update the name associated with your account.</p></div></div><form className="vl-profile-form vl-profile-form-pro" onSubmit={save}><label>Full name<input value={fullName} onChange={e=>setFullName(e.target.value)} maxLength={120} required/></label><label>Email address<input value={user?.email||""} readOnly/><small>Email address is managed by your college account administrator.</small></label><label>Account role<input value={user?.role_name||""} readOnly/></label><button className="button button-green" disabled={saving}>{saving?"Saving…":"Save changes"} <ArrowRight size={15}/></button></form></section>
 <section className="vl-profile-panel vl-security-panel"><div className="vl-profile-panel-heading"><span className="vl-profile-panel-icon"><LockKeyhole size={18}/></span><div><h2>Account security</h2><p>Keep your account protected with a strong password.</p></div></div><form className="vl-profile-form vl-profile-form-pro" onSubmit={savePassword}><label>Current password<input type="password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} required autoComplete="current-password"/></label><label>New password<input type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} minLength={12} required autoComplete="new-password" placeholder="At least 12 characters"/></label><label>Confirm new password<input type="password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} minLength={12} required autoComplete="new-password"/></label><div className="vl-password-hint"><ShieldCheck size={15}/> Use at least 12 characters and avoid reusing an old password.</div><button className="button button-green" disabled={passwordBusy}>{passwordBusy?"Updating…":"Update password"} <ArrowRight size={15}/></button></form></section></div>
 <div className="vl-profile-privacy"><span><LockKeyhole size={17}/></span><div><b>Your information stays protected</b><p>Your personal profile is visible to you. College administrators can access only the records permitted by their assigned role and the platform's privacy controls.</p></div></div>
 {message&&<p className={`vl-feedback vl-profile-feedback ${messageType}`} role="status">{message}</p>}</section></main>;
}

export default function App(){
 const [progress,setProgress]=useState(0); const [legal,setLegal]=useState(null); const root=useRef(null);
 const path=window.location.pathname;
 const isAuthRoute=path==="/login"||path==="/register";
 const isDashboardRoute=path==="/student/dashboard"||path==="/admin/dashboard";
 const isProfileRoute=path==="/profile";
 const isProtectedRoute=isDashboardRoute||isProfileRoute;
 const openAuth=mode=>{window.location.href=mode==="register"?"/register":"/login";};

 // Revalidate the session when the browser restores a protected page from history/BFCache.
 useEffect(()=>{
  if(!isProtectedRoute)return;
  let active=true,checking=false;
  const verifySession=async()=>{
   if(checking)return;
   checking=true;
   try{
    const response=await fetch("/api/auth/me",{credentials:"include",cache:"no-store"});
    if(!response.ok)throw new Error("Authentication required");
   }catch{
    if(active&&window.location.pathname!=="/login")window.location.replace("/login");
   }finally{checking=false;}
  };
  const onPageShow=()=>{verifySession();};
  const onPopState=()=>{verifySession();};
  verifySession();
  window.addEventListener("pageshow",onPageShow);
  window.addEventListener("popstate",onPopState);
  return()=>{
   active=false;
   window.removeEventListener("pageshow",onPageShow);
   window.removeEventListener("popstate",onPopState);
  };
 },[isProtectedRoute,path]);

 useEffect(()=>{if(isAuthRoute)return;const lenis=new Lenis({lerp:.055,smoothWheel:true,wheelMultiplier:.82,touchMultiplier:1.25,syncTouch:true});let raf;const tick=t=>{lenis.raf(t);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);lenis.on("scroll",ScrollTrigger.update);const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?scrollY/max*100:0)};addEventListener("scroll",update,{passive:true});const ctx=gsap.context(()=>{gsap.utils.toArray(".section-kicker,.intro-grid,.intro-statement,.vark-card,.process-step,.method-banner,.research-card,.metrics-note,.get-started").forEach(el=>gsap.from(el,{y:38,opacity:0,duration:.8,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}}));gsap.to(".orbit-one",{rotate:360,duration:55,repeat:-1,ease:"none"});gsap.to(".orbit-two",{rotate:-360,duration:70,repeat:-1,ease:"none"});gsap.to(".art-core",{y:-12,duration:2.8,repeat:-1,yoyo:true,ease:"sine.inOut"});
    gsap.utils.toArray(".hero-student-art img,.vark-photo-wrap img").forEach(img=>gsap.fromTo(img,{yPercent:-5,scale:1.06},{yPercent:5,scale:1, ease:"none",scrollTrigger:{trigger:img.closest("section")||img,start:"top bottom",end:"bottom top",scrub:1.2}}));
    gsap.utils.toArray(".intro,.vark-section,.method-section,.research-section,.statement-section,.get-started").forEach((section,i)=>{gsap.fromTo(section,{ "--wave-shift":"0px" },{"--wave-shift":"18px",ease:"none",scrollTrigger:{trigger:section,start:"top bottom",end:"top top",scrub:1.4}})});
    gsap.utils.toArray(".intro-grid h2,.section-head h2,.method-heading h2,.research-heading h2,.get-started h2").forEach(heading=>gsap.fromTo(heading,{y:55,opacity:0},{y:0,opacity:1,duration:1,ease:"power3.out",scrollTrigger:{trigger:heading,start:"top 88%",once:true}}));},root);return()=>{removeEventListener("scroll",update);cancelAnimationFrame(raf);ctx.revert();lenis.destroy();ScrollTrigger.getAll().forEach(t=>t.kill())}},[]);
 return isAuthRoute?<AuthPage initialMode={path==="/register"?"register":"login"}/>:isProfileRoute?<ProfilePage/>:isDashboardRoute?<DashboardPage/>:<div ref={root} className="app-shell"><div className="scroll-progress" style={{width:`${progress}%`}}/><div className="hero-intro-stage"><Hero onAuth={openAuth}/><Intro/></div><div className="content-sections"><Vark/><Method/><Research/><ExploreMore/><ResponsibleResearch/><FAQ/><Statement/><Footer onLegal={setLegal}/></div>{legal&&<LegalPage type={legal} onClose={()=>setLegal(null)}/>}</div>
}
