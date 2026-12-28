"use client"

import { useState } from "react"
import { ArrowUpRight, ArrowDownRight, Github, Moon, Sun, Mail, FileText, BrainCircuit, ScanEye, Network, Layers3, Cpu, Globe2, ChevronRight, RotateCcw } from "lucide-react"

const root = "https://github.com/iamjagritiyadav/"
const resume = "https://drive.google.com/file/d/1k4Jmu3JfWkdX8SOi3eWcLRLjF114GOTF/view?usp=sharing"

const collections = [
  { name: "Applied ML", label: "Patterns & prediction", color: "#a4b99a", icon: Network },
  { name: "Computer Vision", label: "Perception & imagery", color: "#b6c2e0", icon: ScanEye },
  { name: "LLMs & Agents", label: "Knowledge & reasoning", color: "#e9c3a4", icon: BrainCircuit },
  { name: "AI Systems", label: "Reliability & deployment", color: "#d7c9e4", icon: Cpu },
] as const

const projects = [
  { name: "Elliptic Sentinel", category: "Applied ML", state: "Implemented", description: "Graph neural networks for cryptocurrency fraud detection, with temporal evaluation and a 203k-node transaction graph.", repo: "elliptic-fraud-gnn", demo: "https://blockchain-fraud-detection.streamlit.app/", tags: ["GraphSAGE", "GCN", "XGBoost"] },
  { name: "Plant Sight", category: "Computer Vision", state: "Implemented", description: "YOLO-powered recognition of crop diseases across five major crops with a confidence-aware interface.", repo: "Plant-Sight", demo: "https://plant-sight.streamlit.app/", tags: ["YOLO", "OpenCV", "Streamlit"] },
  { name: "Smart Context Engine", category: "LLMs & Agents", state: "Implemented", description: "Event-driven document intelligence using asynchronous ingestion, vector retrieval and grounded responses.", repo: "Smart-Context-Engine", demo: "", tags: ["FastAPI", "Qdrant", "Inngest"] },
  { name: "Insurellm AI", category: "LLMs & Agents", state: "Implemented", description: "A RAG assistant with query routing and a separate LLM-as-judge evaluation script using illustrative insurance documents.", repo: "AI-Knowledge-Worker-RAG", demo: "", tags: ["Gemini", "ChromaDB", "LiteLLM"] },
  { name: "Hand Gesture Recognition", category: "Computer Vision", state: "Implemented", description: "A CNN-based pipeline for classifying ten hand gestures, including training and evaluation code.", repo: "hand-gesture-recognition-cnn", demo: "", tags: ["TensorFlow", "Keras", "CNN"] },
  { name: "NutriLife AI", category: "Applied ML", state: "Implemented", description: "An experimental nutrition and lifestyle tracker with report OCR and glucose-response estimation, not a diagnostic tool.", repo: "nutrilife-ai", demo: "https://nutrilife-ai-vq52jmatsphtp5fb68ygjs.streamlit.app/", tags: ["Python", "OCR", "Streamlit"] },
  { name: "GeoAgent AI", category: "LLMs & Agents", state: "Design stage", description: "A proposed tool-using AI agent for geospatial analysis with GeoParquet, DuckDB and CoRE Stack integration.", repo: "GeoAgent-AI-Agentic-Geospatial-Intelligence-for-Sustainable-Rural-Development", demo: "", tags: ["LangGraph", "DuckDB", "GIS"] },
  { name: "PashuCare AI", category: "Computer Vision", state: "Design stage", description: "A proposed cattle biometric identification and veterinary records platform using image embeddings and metric learning.", repo: "PashuCare-AI-Biometric-Livestock-Identification-and-Intelligent-Telemedicine-System", demo: "", tags: ["Siamese Network", "YOLO", "FAISS"] },
  { name: "VeriFusion AI", category: "Computer Vision", state: "Design stage", description: "A proposed multimodal media forensic system combining visual and audio detection with explainable reporting.", repo: "Multimodal-Deepfake-Detection-and-Media-Forensics", demo: "", tags: ["Multimodal AI", "PyTorch", "XAI"] },
  { name: "AutoHeal ML", category: "AI Systems", state: "Design stage", description: "A proposed monitoring and recovery pipeline with drift detection, candidate evaluation and controlled rollback.", repo: "Self-Healing-ML-Monitoring-and-Deployment", demo: "", tags: ["MLflow", "Evidently", "Docker"] },
  { name: "CSITM Web Platform", category: "AI Systems", state: "Implemented", description: "Institutional website development for the Centre for Software & IT Management at IIM Bangalore.", repo: "csitm-website", demo: "https://csitm-website.vercel.app/", tags: ["Web", "Deployment", "Collaboration"] },
] as const

const journey = [
  { place: "IIM Bangalore", title: "Research & software development", text: "Reviewed research literature for user-centric digital transformation and contributed to survey and interview instruments, institutional websites and deployment." },
  { place: "IIT Ropar / ANNAM.AI", title: "Applied computer vision", text: "Worked on plant disease recognition, image preprocessing and practical challenges of applying visual models to real-world agricultural data." },
  { place: "Ethara AI", title: "LLM post-training & evaluation", text: "Worked on prompt writing, AI output evaluation and structured quality assessment." },
  { place: "University of Lucknow", title: "B.Tech · CSE (Artificial Intelligence)", text: "Final-year undergraduate, expected to graduate in 2027. Building foundations in machine learning, programming and applied research." },
]

export default function Home() {
  const [dark, setDark] = useState(false)
  const [selected, setSelected] = useState<string>("All")
  const [flipped, setFlipped] = useState(false)
  const visible = selected === "All" ? projects : projects.filter(project => project.category === selected)

  return (
    <div className="jy-studio" data-theme={dark ? "dark" : "light"}>
      <header className="studio-nav">
        <a className="wordmark" href="#home" aria-label="Jagriti home">jagriti<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Projects</a><a href="#journey">Journey</a><a href="#contact">Contact</a><a href="/blog" className="desktop-link">Blog</a>
        </nav>
        <button className="theme" onClick={() => setDark(!dark)} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
      </header>
      <main id="home">
        <section className="intro">
          <div className="intro-copy">
            <p className="eyebrow"><span className="status-dot" /> B.Tech CSE (AI) · 2027</p>
            <h1>Jagriti<br/>Yadav<span className="accent">.</span></h1>
            <p className="lead">Building AI that<br/>works beyond the notebook.</p>
            <p className="intro-desc">I’m a final-year engineer exploring applied machine learning, computer vision, intelligent agents and the systems that bring them into the real world.</p>
            <div className="intro-actions"><a className="primary-action" href="#work">Explore my work <ArrowDownRight size={17}/></a><a className="secondary-action" href={resume} target="_blank" rel="noreferrer"><FileText size={17}/> Resume</a><a className="secondary-action" href={root} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div>
          </div>
          <div className="identity-wrap">
            <button className="identity" onClick={() => setFlipped(!flipped)} aria-pressed={flipped} aria-label={flipped ? "Show profile portrait" : "Show profile details"}>
              <div className="id-top"><span>Personal research studio</span><span>JY / AI</span></div>
              {!flipped ? <><div className="portrait-frame"><img src="https://avatars.githubusercontent.com/u/175474136?v=4" alt="Jagriti Yadav" /><div className="portrait-caption"><span>AI / ML</span><span>India</span></div></div><div className="id-bottom"><strong>Curiosity in practice.</strong><span><RotateCcw size={16}/> Flip profile</span></div></> : <div className="id-details"><p>Research interests</p><h2>Computer vision.<br/>Graph learning.<br/>Intelligent agents.</h2><p>Python · Java · Applied AI</p><p>University of Lucknow</p><span className="flip-back"><RotateCcw size={16}/> Return to front</span></div>}
            </button>
          </div>
        </section>

        <section id="work" className="studio-section">
          <div className="section-heading"><div><p className="eyebrow">Project collection</p><h2>Explore by discipline<span className="accent">.</span></h2></div><p>From experiments and model evaluation to software that users can actually interact with.</p></div>
          <div className="collection-grid">
            {collections.map((collection) => {
              const Icon = collection.icon
              return <button key={collection.name} onClick={() => setSelected(collection.name)} className={`collection ${selected === collection.name ? "active" : ""}`} style={{ "--collection": collection.color } as React.CSSProperties} aria-pressed={selected === collection.name}>
                <div className="collection-visual"><Icon size={48} strokeWidth={1.2}/><div className="orbit a"/><div className="orbit b"/></div><div className="collection-copy"><span>{collection.label}</span><strong>{collection.name}</strong><ArrowUpRight size={18}/></div>
              </button>
            })}
          </div>
          <div className="work-heading"><h3>{selected === "All" ? "Selected work" : selected}</h3><button className="show-all" onClick={() => setSelected("All")} aria-pressed={selected === "All"}>Show all <ChevronRight size={15}/></button></div>
          <div className="project-grid">
            {visible.map(project => <article className="project" key={project.name}><div className="project-top"><span>{project.category}</span><span className={`project-state ${project.state === "Implemented" ? "implemented" : ""}`}>{project.state}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={root+project.repo} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={15}/></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}</div></article>)}
          </div>
        </section>
        <section id="journey" className="studio-section journey-section">
          <div className="section-heading"><div><p className="eyebrow">Experience & education</p><h2>Learning by doing<span className="accent">.</span></h2></div><p>My path through research, engineering and experimentation.</p></div>
          <div className="journey-list">{journey.map((item,index)=><article key={item.place} className="milestone"><div className="milestone-marker"><span>{String(index+1).padStart(2,"0")}</span></div><div><p className="milestone-place">{item.place}</p><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
          <a className="secondary-action" href="/experience">More experience <ArrowUpRight size={16}/></a>
        </section>
        <section id="contact" className="contact-section"><div><p className="eyebrow">Contact</p><h2>Let’s build<br/>something useful.</h2><p>Open to research collaborations and applied AI engineering opportunities.</p></div><div className="contact-links"><a href="mailto:iamyjagriti@gmail.com"><Mail size={19}/> Get in touch <ArrowUpRight size={18}/></a><a href={root} target="_blank" rel="noreferrer"><Github size={19}/> Explore GitHub <ArrowUpRight size={18}/></a><a href="/certifications"><Layers3 size={19}/> Certifications <ArrowUpRight size={18}/></a></div></section>
      </main>
      <footer className="studio-footer"><span>Jagriti Yadav · 2026</span><a href="#home">Back to top ↑</a><a href="/contact">Contact page</a></footer>
      <style>{`
        .jy-studio{--paper:#f5f3e9;--ink:#17241d;--muted:#657167;--line:#d9ddd3;--panel:#fdfcf6;--green:#235d45;--greenText:#f9fcf7;--darkpanel:#253d31;background:var(--paper);color:var(--ink);min-height:100vh;font-family:Arial,Helvetica,sans-serif;transition:background .25s,color .25s;overflow:hidden}
        .jy-studio[data-theme=dark]{--paper:#14221b;--ink:#eff6e9;--muted:#aab8a8;--line:#354a3c;--panel:#1c3026;--green:#b6dc9f;--greenText:#12251a;--darkpanel:#263e30}
        .jy-studio a{text-decoration:none;color:inherit}.jy-studio button{cursor:pointer;font:inherit}.jy-studio button:focus-visible,.jy-studio a:focus-visible{outline:2px solid var(--green);outline-offset:4px}.studio-nav{height:84px;display:flex;align-items:center;justify-content:space-between;max-width:1430px;margin:auto;padding:0 5%;border-bottom:1px solid var(--line)}
        .wordmark{font-size:24px;font-weight:750;letter-spacing:-1.8px}.wordmark span,.accent{color:var(--green)}.studio-nav nav{display:flex;gap:28px;font-size:14px;font-weight:600}.studio-nav nav a:hover{color:var(--green)}.theme{border:1px solid var(--line);background:var(--panel);color:var(--ink);width:42px;height:42px;border-radius:50%;display:grid;place-items:center}
        .intro{max-width:1430px;margin:auto;min-height:calc(100vh - 84px);display:grid;grid-template-columns:1.12fr .88fr;gap:7%;align-items:center;padding:72px 5% 88px}.eyebrow{font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:var(--muted);display:flex;align-items:center;gap:8px}.status-dot{width:8px;height:8px;background:#79a974;border-radius:50%;display:inline-block}.intro h1{font-size:clamp(88px,10vw,155px);line-height:.82;letter-spacing:-.085em;font-weight:800;margin:29px 0 34px}.lead{font-size:clamp(30px,3.2vw,51px);font-weight:600;line-height:1.05;letter-spacing:-.045em}.intro-desc{max-width:500px;color:var(--muted);font-size:17px;line-height:1.72;margin-top:24px}.intro-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:32px}.primary-action,.secondary-action{display:inline-flex;align-items:center;gap:9px;padding:13px 17px;border-radius:6px;font-size:13px;font-weight:650;transition:transform .2s,background .2s}.primary-action{background:var(--green);color:var(--greenText)!important}.secondary-action{background:var(--panel);border:1px solid var(--line)}.primary-action:hover,.secondary-action:hover{transform:translateY(-3px)}
        .identity-wrap{display:flex;justify-content:center;align-items:center;padding:18px}.identity{display:flex;flex-direction:column;text-align:left;background:#203c30;color:#f5f4e9;border:1px solid #4c6b56;width:100%;max-width:475px;min-height:480px;padding:22px;box-shadow:14px 17px 0 #98aa8a3d;border-radius:12px;transition:transform .3s}.identity:hover{transform:translateY(-4px) rotate(-.6deg)}.id-top,.id-bottom{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:11px;letter-spacing:1.2px;text-transform:uppercase}.id-top{margin-bottom:20px;color:#c3d4c2}.portrait-frame{position:relative;flex:1;min-height:340px;overflow:hidden;background:#cbd2ba;border-radius:5px}.portrait-frame img{width:100%;height:340px;object-fit:cover;display:block;filter:saturate(.65);object-position:center}.portrait-caption{position:absolute;bottom:0;left:0;right:0;display:flex;justify-content:space-between;padding:12px 13px;background:#13241bcf;font-size:11px;letter-spacing:2px}.id-bottom{margin-top:20px}.id-bottom span,.flip-back{display:flex;gap:6px;align-items:center;color:#c3d4c2}.id-details{min-height:400px;display:flex;flex-direction:column;gap:24px;justify-content:center}.id-details p{color:#bdd0bc}.id-details h2{font-size:37px;line-height:1.16;letter-spacing:-1px}.flip-back{margin-top:10px;font-size:13px}
        .studio-section{max-width:1430px;margin:auto;padding:90px 5%;border-top:1px solid var(--line);scroll-margin-top:20px}.section-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;margin-bottom:36px}.section-heading h2{font-size:clamp(35px,5vw,65px);line-height:1.05;letter-spacing:-.06em;font-weight:760;margin-top:12px}.section-heading>p{color:var(--muted);max-width:310px;line-height:1.5;font-size:15px}.collection-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}.collection{border:1px solid var(--line);text-align:left;border-radius:8px;overflow:hidden;background:var(--panel);color:var(--ink);transition:transform .2s,border .2s}.collection:hover,.collection.active{transform:translateY(-4px);border-color:var(--green)}.collection-visual{height:160px;background:var(--collection);color:#24352c;display:grid;place-items:center;position:relative;overflow:hidden}.collection-visual svg{z-index:1}.orbit{position:absolute;width:128px;height:128px;border:1px solid #24352c30;border-radius:50%}.orbit.b{width:182px;height:182px;border-style:dashed}.collection-copy{display:grid;grid-template-columns:1fr auto;gap:8px;padding:19px 15px}.collection-copy span{grid-column:1/-1;color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.6px}.collection-copy strong{font-size:clamp(13px,1.35vw,20px);letter-spacing:-.4px}.collection-copy svg{color:var(--green)}.work-heading{display:flex;align-items:center;justify-content:space-between;margin:40px 0 18px}.work-heading h3{font-size:26px;font-weight:750;letter-spacing:-.8px}.show-all{display:flex;align-items:center;gap:5px;background:none;border:0;color:var(--green);font-size:13px}.project-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}.project{display:flex;flex-direction:column;min-height:260px;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:22px;transition:border .2s,transform .2s}.project:hover{border-color:var(--green);transform:translateY(-2px)}.project-top{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;color:var(--muted)}.project-state{background:#a276351a;color:var(--ink);border-radius:4px;padding:5px 7px;white-space:nowrap}.project-state.implemented{background:#77a56f2b}.project h3{font-size:24px;line-height:1.1;letter-spacing:-.7px;font-weight:750;margin:17px 0 9px}.project p{font-size:14px;line-height:1.6;color:var(--muted);flex:1}.tags{display:flex;gap:6px;flex-wrap:wrap;margin:19px 0 17px}.tags span{background:var(--paper);border:1px solid var(--line);font-size:10px;padding:4px 7px;border-radius:3px}.project-links{display:flex;gap:18px;border-top:1px solid var(--line);padding-top:15px;font-size:12px;font-weight:700;color:var(--green)}.project-links a{display:flex;gap:5px;align-items:center}
        .journey-section{max-width:1150px}.journey-list{margin:18px 0 25px}.milestone{display:grid;grid-template-columns:80px 1fr;border-top:1px solid var(--line);padding:27px 0;gap:16px}.milestone-marker{font-size:24px;color:var(--green);font-weight:700;letter-spacing:-1px}.milestone-place{font-size:12px;text-transform:uppercase;color:var(--muted);letter-spacing:1px;font-weight:700}.milestone h3{font-weight:750;font-size:26px;letter-spacing:-.7px;margin:7px 0}.milestone div>p:last-child{color:var(--muted);max-width:720px;font-size:15px;line-height:1.65}
        .contact-section{background:#203c30;color:#f5f3e9;display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center;padding:70px 7%}.contact-section .eyebrow{color:#adceae}.contact-section h2{font-size:clamp(43px,6.3vw,90px);line-height:.98;font-weight:750;letter-spacing:-.06em;margin:18px 0}.contact-section p:last-child{color:#c4d5c2;font-size:15px;line-height:1.6}.contact-links{display:flex;flex-direction:column}.contact-links a{display:grid;grid-template-columns:26px 1fr 20px;align-items:center;gap:12px;border-bottom:1px solid #ffffff33;padding:20px 5px;font-size:16px}.contact-links a:hover{color:#b9dfa8}.studio-footer{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:22px 5%;color:var(--muted);font-size:12px}
        @media(max-width:900px){.intro{grid-template-columns:1fr;min-height:0;gap:38px;padding-top:58px}.identity-wrap{justify-content:flex-start;padding:0}.identity{max-width:450px}.collection-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.project-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:600px){.studio-nav{height:67px;padding:0 5%}.studio-nav nav{gap:13px;font-size:12px}.desktop-link{display:none}.wordmark{font-size:19px}.theme{width:34px;height:34px}.intro{padding-top:45px;padding-bottom:60px}.intro h1{font-size:clamp(72px,16vw,110px);margin:24px 0}.intro-desc{font-size:15px}.identity{min-height:0;padding:14px;box-shadow:8px 10px 0 #98aa8a3d}.portrait-frame,.portrait-frame img{min-height:0;height:290px}.id-top,.id-bottom{font-size:9px}.studio-section{padding:58px 5%}.section-heading{display:block}.section-heading>p{margin-top:15px}.collection-visual{height:120px}.collection-copy{padding:13px 10px}.collection-copy span{font-size:9px}.project-grid{grid-template-columns:1fr}.project{min-height:230px}.milestone{grid-template-columns:40px 1fr;gap:10px}.milestone h3{font-size:21px}.contact-section{grid-template-columns:1fr;padding:55px 5%;gap:25px}}
        @media(prefers-reduced-motion:reduce){.jy-studio *{transition:none!important;scroll-behavior:auto!important}}
      `}</style>
    </div>
  )
}
