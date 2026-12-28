"use client"
import {useState} from "react"
import Link from "next/link"
import {ArrowUpRight} from "lucide-react"
import {blogPosts,allTags} from "@/lib/blog-data"
import PageShell from "@/components/page-shell"
export default function BlogPage(){
 const [query,setQuery]=useState("")
 const [tag,setTag]=useState<string|null>(null)
 const posts=blogPosts.filter(p=>(p.title+" "+p.description).toLowerCase().includes(query.toLowerCase())&&(!tag||p.tags.includes(tag)))
 return <PageShell><div className="section-title"><h2>Notes on AI.<br/><em>From research to engineering.</em></h2><p>Technical writing, experiments and lessons from building AI systems.</p></div><div className="writing-filters"><label className="minor" htmlFor="article-search">Search articles</label><input id="article-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by topic or keyword"/><div className="tags">{[null,...allTags].map(t=><button key={t??"all"} className={"pill "+(t===tag?"solid":"light")} onClick={()=>setTag(t)}>{t??"All topics"}</button>)}</div></div><div className="project-grid">{posts.map(p=><article className="project-card" key={p.slug}><div className="project-meta"><span>{p.readingTime}</span><span>{p.date}</span></div><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-actions"><Link href={"/blog/"+p.slug}>Read article <ArrowUpRight size={15}/></Link></div></article>)}</div>{!posts.length&&<p className="minor">No matching articles.</p>}</PageShell>
}
