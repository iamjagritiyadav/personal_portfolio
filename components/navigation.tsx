import Link from "next/link"
export function Navigation(){return <header className="folio-header"><Link className="brand" href="/">J<span>Y</span><small>Jagriti Yadav</small></Link><nav aria-label="Navigation" className="secondary-nav"><Link href="/#work">Work</Link><Link href="/#journey">Journey</Link><Link href="/blog">Writing</Link><Link href="/#contact">Contact</Link></nav></header>}
