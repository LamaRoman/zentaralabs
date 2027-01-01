"use client";
import Link from "next/link";
import { useRef } from "react";
export function MobileNav(){const ref=useRef<HTMLDetailsElement>(null);const close=()=>{if(ref.current)ref.current.open=false};return <details ref={ref} className="zl-mobile-nav"><summary aria-label="Menu">Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation"><Link href="/#products" onClick={close}>Products</Link><Link href="/#pricing" onClick={close}>Pricing</Link><Link href="/getting-started" onClick={close}>Getting started</Link><Link href="/blog" onClick={close}>Resources</Link><Link href="/#about" onClick={close}>Company</Link><Link href="/#contact" onClick={close}>Book a demo</Link></nav></details>}
