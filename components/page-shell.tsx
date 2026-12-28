import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
export default function PageShell({children}: {children: React.ReactNode}){return <div className="folio"><Navigation/><main className="section">{children}</main><Footer/></div>}
