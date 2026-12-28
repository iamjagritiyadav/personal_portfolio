"use client"

import { useEffect, useState } from "react"
import { ArrowDown, ArrowUpRight, BrainCircuit, ChevronLeft, ChevronRight, Code2, Github, GraduationCap, Layers, Linkedin, Mail, Moon, ScanEye, Sun, X, Workflow, Fingerprint } from "lucide-react"

const github = "https://github.com/iamjagritiyadav"
const linkedin = "https://in.linkedin.com/in/iamyjagriti"
const resume = "https://drive.google.com/file/d/1k4Jmu3JfWkdX8SOi3eWcLRLjF114GOTF/view?usp=sharing"

const disciplines = [
  { name: "Machine learning", text: "Data, prediction & graphs", icon: Workflow, tone: "slate" },
  { name: "Computer vision", text: "Images, identity & perception", icon: ScanEye, tone: "sage" },
  { name: "Generative AI", text: "Retrieval, reasoning & agents", icon: BrainCircuit, tone: "lilac" },
  { name: "Engineering", text: "Software, platforms & MLOps", icon: Code2, tone: "clay" },
] as const

type Project = { name: string; repo: string; category: string; description: string; tags: string[]; demo?: string; planned?: boolean }
const projects: Project[] = [
  { name:"Elliptic Sentinel",repo:"elliptic-fraud-gnn",category:"Machine learning",description:"Graph-based cryptocurrency fraud detection using 203,769 transaction nodes, temporal evaluation and an interactive dashboard.",tags:["GraphSAGE","GCN","XGBoost"],demo:"https://blockchain-fraud-detection.streamlit.app/" },
  { name:"Plant Sight",repo:"Plant-Sight",category:"Computer vision",description:"Computer vision-based crop disease recognition covering five major crops, with confidence-aware predictions.",tags:["YOLO","OpenCV","Streamlit"],demo:"https://plant-sight.streamlit.app/" },
  { name:"Smart Context Engine",repo:"Smart-Context-Engine",category:"Generative AI",description:"Asynchronous document ingestion, vector retrieval and evidence-grounded question answering.",tags:["FastAPI","Qdrant","Inngest"] },
  { name:"Insurellm AI",repo:"AI-Knowledge-Worker-RAG",category:"Generative AI",description:"Document assistant with query routing, persistent retrieval and LLM-as-judge evaluation using demonstration insurance data.",tags:["Gemini","ChromaDB","RAG"] },
  { name:"Hand Gesture Recognition",repo:"hand-gesture-recognition-cnn",category:"Computer vision",description:"CNN classification of ten hand gestures with a full data processing, training and evaluation workflow.",tags:["TensorFlow","Keras","CNN"] },
  { name:"NutriLife AI",repo:"nutrilife-ai",category:"Machine learning",description:"Experimental nutrition and lifestyle tracking, medical-report OCR and glucose-response estimation for awareness.",tags:["Python","OCR","Streamlit"],demo:"https://nutrilife-ai-vq52jmatsphtp5fb68ygjs.streamlit.app/" },
  { name:"GeoAgent AI",repo:"GeoAgent-AI-Agentic-Geospatial-Intelligence-for-Sustainable-Rural-Development",category:"Generative AI",description:"Design for a tool-using AI agent connecting natural-language questions with geospatial analytics and CoRE Stack data.",tags:["LangGraph","DuckDB","GeoParquet"],planned:true },
  { name:"PashuCare AI",repo:"PashuCare-AI-Biometric-Livestock-Identification-and-Intelligent-Telemedicine-System",category:"Computer vision",description:"Design for livestock biometric identification and veterinary healthcare records using metric learning.",tags:["Siamese Network","YOLO","FAISS"],planned:true },
  { name:"VeriFusion AI",repo:"Multimodal-Deepfake-Detection-and-Media-Forensics",category:"Computer vision",description:"Design for combined image, video and audio manipulation detection with explainable forensic reports.",tags:["PyTorch","Multimodal AI","XAI"],planned:true },
  { name:"AutoHeal ML",repo:"Self-Healing-ML-Monitoring-and-Deployment",category:"Engineering",description:"Design for autonomous monitoring, drift detection, validated retraining and controlled model rollback.",tags:["MLflow","Evidently","Docker"],planned:true },
  { name:"Face & Emotion Detection",repo:"Emotion-detection-YOLOv12",category:"Computer vision",description:"Image-based facial and expression classification with YOLOv12 and a Streamlit interface.",tags:["YOLOv12","OpenCV","Vision"] },
  { name:"Disease Severity Prediction",repo:"Disease-prediction-model",category:"Machine learning",description:"Exploratory regression models on a structured cancer-severity dataset; not a clinical model.",tags:["Scikit-learn","Regression","Python"] },
  { name:"Roadmap Mentor",repo:"roadmap-mentor",category:"Generative AI",description:"Learning roadmap and coding sprint system concept with structured tasks and progress tracking.",tags:["AI Mentoring","Learning Tools"],planned:true },
  { name:"CSITM Website",repo:"csitm-website",category:"Engineering",description:"Institutional website development for the Centre for Software & IT Management at IIM Bangalore.",tags:["Web","Deployment"],demo:"https://csitm-website.vercel.app/" },
  { name:"TECH@IIMB",repo:"Tech-Symposium",category:"Engineering",description:"Multi-page symposium website for event information and participation workflows.",tags:["Web","UI","Deployment"],demo:"https://techsymposium-2026.vercel.app/" },
  { name:"Lucknow.today",repo:"github-devday",category:"Engineering",description:"Event discovery platform project for organizing and exploring local events.",tags:["Next.js","MongoDB","Web"] },
  { name:"Gemini Chatbot",repo:"Jagriti-s-Gemini-Chatbot",category:"Generative AI",description:"A chatbot exploration repository.",tags:["Gemini","LLM"] },
  { name:"Plant Village",repo:"Plant_Village",category:"Computer vision",description:"Plant-related computer vision exploration and coursework.",tags:["Computer Vision"] },
  { name:"FlyRank Internship Workspace",repo:"flyrank-internship",category:"Machine learning",description:"Applied search intelligence training and assignment workspace.",tags:["Search","ML","Learning"] },
  { name:"ANNAM Vision",repo:"annam-vision-model",category:"Computer vision",description:"Computer vision research workspace.",tags:["ML","Vision"],planned:true },
]

const experiences = [
  { org:"IIM Bangalore · CSITM", title:"Research & software development", detail:"Reviewed 20+ research papers on user-centric digital transformation, organized research instruments and contributed to the symposium and CSITM websites.", type:"Research internship" },
  { org:"IIT Ropar · ANNAM.AI", title:"Computer vision & applied ML", detail:"Worked on agricultural disease detection and image preprocessing, with attention to differences between controlled and real-world image data.", type:"AI/ML internship" },
  { org:"Ethara AI", title:"LLM post-training & evaluation", detail:"Prompt writing, comparative AI output evaluation and structured quality assessments.", type:"AI internship" },
  { org:"NIELIT", title:"Cybersecurity foundations", detail:"Network security, cyber defense fundamentals and threat analysis training.", type:"Internship" },
  { org:"Headstarter AI", title:"Software engineering fellowship", detail:"Applied engineering practice through technical projects and software development.", type:"Fellowship" },
  { org:"Samsung Innovation Campus", title:"Program coordination", detail:"Supported programming batch coordination, curriculum delivery and student learning.", type:"Community" },
  { org:"University of Lucknow", title:"B.Tech · Computer Science & Engineering (AI)", detail:"2023–2027 (expected). Focus on applied AI, machine learning, software engineering and research.", type:"Education" }
]
const certificates = ["McKinsey Forward Program","Aspire Institute Leadership Program","Google Foundations of Project Management","SQL (Advanced)","Data Analytics","Python Certification","Cyber Security Simulation","Introduction to Psychology — Yale","International Conference on Computational Intelligence & Cyber Security"]
const roles = ["Applied AI Engineer", "Machine Learning Developer", "Computer Vision Researcher", "AI Systems Builder"]
const extraRepos = ["DSA-Practice","Python---freecodecamp","AI-Engineer-Roadmap","Your-legal-companion","personal_portfolio"]

export default function Home() {
  const [night, setNight] = useState(false)
  const [role, setRole] = useState(0)
  const [active, setActive] = useState("All")
  const [identity, setIdentity] = useState(false)
  const [menu, setMenu] = useState(false)
  const [clock,setClock] = useState("")
  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",hour12:true}).format(new Date()))
    update(); const timer = setInterval(update,60000); return () => clearInterval(timer)
  }, [])
  const links = [["Home","#home"],["Work","#work"],["Journey","#journey"],["Skills","#skills"],["Credentials","#credentials"],["Contact","#contact"]]
  const shown = active === "All" ? projects : projects.filter(p => p.category === active)
  const changeRole = (step: number) => setRole(i => (i + step + roles.length) % roles.length)

  return (
  <div className="folio" data-night={night}>
    <header className="folio-header">
      <a href="#home" className="brand" aria-label="Jagriti Yadav home">J<span>Y</span><small>Jagriti Yadav</small></a>
      <nav className={menu ? "nav-open" : ""} aria-label="Primary navigation">{links.map(([label,href]) => <a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <div className="header-tools">{clock && <span className="clock">{clock} · IST</span>}<button className="mode-switch" onClick={()=>setNight(v=>!v)} aria-label={night?"Switch to light theme":"Switch to dark theme"} title="Change appearance">{night?<Sun size={18}/>:<Moon size={18}/>}</button><button className="mobile-toggle" onClick={()=>setMenu(!menu)} aria-expanded={menu}>{menu?"Close":"Menu"}</button></div>
    </header>
    <main id="home">
      <section className="hero">
        <div className="hero-text">
          <p className="minor"><span className="availability"/> Final-year CSE (AI) student · 2027</p>
          <h1>Hi, I’m<br/><em>Jagriti Yadav.</em></h1>
          <p className="role-label">Working at the intersection of research and engineering.</p>
          <div className="role-deck" aria-live="polite"><button onClick={()=>changeRole(-1)} aria-label="Previous role"><ChevronLeft size={18}/></button><span key={role}>{roles[role]}</span><button onClick={()=>changeRole(1)} aria-label="Next role"><ChevronRight size={18}/></button></div>
          <div className="actions"><a className="pill solid" href="#work">Explore work <ArrowDown size={17}/></a><a className="pill light" href="#contact">Contact me <ArrowUpRight size={17}/></a></div>
          <div className="socials"><a href={resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14}/></a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a></div>
        </div>
        <button className="identity-panel" onClick={()=>setIdentity(!identity)} aria-pressed={identity} aria-label={identity?"Show portrait":"Explore profile card"}>
          <div className="id-meta"><span>JY • Portfolio</span><span>India / IN</span></div>
          {!identity?<><div className="portrait"><img src="https://avatars.githubusercontent.com/u/175474136?v=4" alt="Jagriti Yadav" /><span className="portrait-mark">JY.</span></div><div className="id-caption"><strong>Curious by nature.</strong><span>View profile <ArrowUpRight size={16}/></span></div></>:<div className="identity-details"><Fingerprint size={42}/><h2>Research.<br/>Build.<br/>Evaluate.</h2><p>University of Lucknow · Computer Science & AI</p><p>Python / Java / Computer Vision / LLMs</p><span>Return to portrait <X size={15}/></span></div>}
        </button>
        <div className="hero-foot"><span>Research · Applied AI · Software</span><a href="#work">Scroll to explore ↓</a></div>
      </section>
      <section className="section work" id="work">
        <div className="section-title"><h2>My work.<br/><em>Four ways to explore.</em></h2><p>Choose a discipline to discover my projects, experiments and research designs.</p></div>
        <div className="exhibit-grid">{disciplines.map(d=>{const Icon=d.icon;return <button key={d.name} className={"exhibit "+d.tone+(active===d.name?" chosen":"")} onClick={()=>setActive(d.name)} aria-pressed={active===d.name}><div className="exhibit-art"><div className="orbit-one"/><div className="orbit-two"/><Icon size={48} strokeWidth={1.2}/></div><div className="exhibit-label"><h3>{d.name}</h3><p>{d.text}</p><ArrowUpRight size={20}/></div></button>})}</div>
        <div className="catalog-header"><h3>{active==="All"?"Project catalog":active}</h3><button className="pill light" onClick={()=>setActive("All")} aria-pressed={active==="All"}>View all {projects.length} projects</button></div>
        <div className="project-grid">{shown.map(p=><article className="project-card" key={p.repo}><div className="project-meta"><span>{p.category}</span><span className={"state "+(p.planned?"planned":"")}>{p.planned?"Design stage":"Project repository"}</span></div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-actions"><a href={github+"/"+p.repo} target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={14}/></a>{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer">Demo <ArrowUpRight size={14}/></a>}</div></article>)}</div>
        <details className="repo-archive"><summary>Other learning and archive repositories</summary><div>{extraRepos.map(r=><a key={r} href={github+"/"+r} target="_blank" rel="noreferrer">{r}<ArrowUpRight size={14}/></a>)}</div></details>
      </section>
      <section className="section journey" id="journey"><div className="section-title"><h2>My journey.<br/><em>Learning through practice.</em></h2><p>Research, engineering, education and community contributions.</p></div><div className="timeline">{experiences.map(e=><article key={e.org} className="timeline-item"><div className="timeline-left"><span className="timeline-dot"/><p>{e.type}</p><h3>{e.org}</h3></div><div><h4>{e.title}</h4><p>{e.detail}</p></div></article>)}</div></section>
      <section className="section" id="skills"><div className="section-title"><h2>My toolkit<span>.</span></h2><p>Technologies I use in projects and areas I’m actively exploring.</p></div><div className="skill-grid">{[{name:"Languages",items:["Python","Java","SQL"]},{name:"AI & ML",items:["PyTorch","TensorFlow","Scikit-learn","OpenCV","YOLO"]},{name:"LLM Systems",items:["RAG","Qdrant","ChromaDB","Prompt evaluation"]},{name:"Engineering",items:["FastAPI","Git","GitHub","Docker","Streamlit"]},{name:"Research in development",items:["LangGraph","GeoParquet","Multimodal fusion","MLflow"]}].map(s=><article className="skill-card" key={s.name}><h3>{s.name}</h3><div className="tags">{s.items.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></section>
      <section className="section" id="credentials"><div className="section-title"><h2>Beyond coursework<span>.</span></h2><p>Learning programs, professional development and certifications.</p></div><div className="certificate-grid">{certificates.map(c=><article key={c}><GraduationCap size={22}/><span>{c}</span></article>)}</div><div className="writing"><div><h3>Research notes & technical writing</h3><p>Explore my existing articles and engineering notes.</p></div><a className="pill light" href="/blog">Read the blog <ArrowUpRight size={16}/></a></div></section>
      <section className="contact" id="contact"><div><p className="minor">Open to research and AI engineering opportunities</p><h2>Let’s make<br/>something meaningful.</h2><p>I’d love to connect with researchers, engineers and people building useful AI systems.</p></div><div className="contact-options"><a href="mailto:iamyjagriti@gmail.com"><Mail size={20}/> Email me <ArrowUpRight size={20}/></a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={20}/> LinkedIn <ArrowUpRight size={20}/></a><a href={github} target="_blank" rel="noreferrer"><Github size={20}/> GitHub <ArrowUpRight size={20}/></a></div></section>
    </main>
    <footer className="footer"><span>© 2026 Jagriti Yadav</span><a href="#home">Back to top ↑</a><a href={resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14}/></a></footer>
  </div>
  )
}
