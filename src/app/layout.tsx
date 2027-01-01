import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase:new URL("https://zentaralabs.com"),
  title:{default:"Zentara Labs | School Management, Attendance & HR Software in Nepal",template:"%s | Zentara Labs"},
  description:"Zentara Labs Pvt. Ltd. builds Nepal-first school management and accounting software, and attendance, HR and payroll software. Explore Zentara Shikshya and Attend Xpress, transparent pricing and onboarding.",
  authors:[{name:"Zentara Labs Pvt. Ltd."}],creator:"Zentara Labs",publisher:"Zentara Labs",
  alternates:{canonical:"/"},
  verification:{google:"Po55SOPbcSJe1IshWGzcV4dKS_swpJ3z5Jz-5MnZXEw"},
  openGraph:{type:"website",locale:"en_NP",siteName:"Zentara Labs",images:[{url:"/zentara-social.png",width:1200,height:630,alt:"Zentara Labs — school management, attendance and HR software"}],title:"Zentara Labs | Practical software built for Nepal",description:"School management, accounting, attendance and HR software for Nepali organisations."},
  twitter:{card:"summary_large_image",images:["/zentara-social.png"],title:"Zentara Labs | Practical software built for Nepal",description:"Zentara Shikshya and Attend Xpress. Clear workflows, Nepal-first software."},
  robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large"}},
};
const orgJsonLd={"@context":"https://schema.org","@type":"Organization","@id":"https://zentaralabs.com/#organization",name:"Zentara Labs Pvt. Ltd.",url:"https://zentaralabs.com",email:"support@zentaralabs.com",description:"Nepal-based software company focused on school management, accounting, attendance and HR.",address:{"@type":"PostalAddress",addressLocality:"Kathmandu",addressCountry:"NP"},contactPoint:{"@type":"ContactPoint",telephone:"+977-9761154213",contactType:"sales and support",areaServed:"NP"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body className="antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(orgJsonLd)}}/>{children}</body></html>}
