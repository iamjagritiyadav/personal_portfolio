import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
const inter = Inter({ subsets:["latin"], variable:"--font-inter" })
const mono = JetBrains_Mono({ subsets:["latin"], variable:"--font-jetbrains-mono" })
export const metadata: Metadata = { title:"Jagriti Yadav — Applied AI & Research", description:"AI and machine learning portfolio of Jagriti Yadav, covering computer vision, agentic AI, graph learning, research and software engineering.", icons:{icon:"/icon.svg"} }
export const viewport: Viewport = {themeColor:"#eae6e1",width:"device-width",initialScale:1}
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) { return <html lang="en"><body className={inter.variable+" "+mono.variable+" font-sans antialiased"}>{children}<Analytics/></body></html> }
