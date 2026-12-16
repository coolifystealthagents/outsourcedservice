import {AcrClient} from './acr-client';import {ExperienceEnhancer} from './experience-enhancer';import Script from 'next/script';import './globals.css';import type {Metadata} from 'next';
import './studio.css';
import "./site-chrome-fixes.css";

export const metadata:Metadata={metadataBase:new URL('https://outsourcedservice.com'),title:{default:'Outsourced Service | Filipino service teams',template:'%s | Outsourced Service'},description:'Plan a Filipino service team around recurring work, safe access, clear handoffs, and practical review rules.',icons:{icon:'/logo.svg'},openGraph:{title:'Outsourced Service',description:'Plan recurring business work for a Filipino service team.',url:'https://outsourcedservice.com',siteName:'Outsourced Service',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){const organization={'@context':'https://schema.org','@type':'Organization','@id':'https://outsourcedservice.com/#organization',name:'Outsourced Service',url:'https://outsourcedservice.com',logo:'https://outsourcedservice.com/logo.svg',parentOrganization:{'@type':'Organization',name:'Stealth Agents',url:'https://stealthagents.com/'},areaServed:{'@type':'Country',name:'Philippines'}};return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}}/>{children}<AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'outsourced-service',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
        <Script
          id="databull-analytics"
          src="https://databull.stealthagents.us/js/script.js"
          data-website-id="dc_xvjc5m1qikdh3m"
          data-domain="outsourcedservice.com"
          strategy="afterInteractive"
        /><PostCoverAssets /></body></html>}

import PostCoverAssets from "./PostCoverAssets";
