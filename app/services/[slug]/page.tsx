import { MappedServiceBrief, NewPublishedService } from "../published-service-catalog";
import { publishedServiceMetadata, publishedServiceSlugs, serviceBriefs } from "../published-service-data";
import {notFound} from 'next/navigation';
import {Header,Footer} from '../../components';
import {ServiceDetail} from '../../studio';
import d from '../../studio-data.json';
export function generateStaticParams(){return [...new Set([...d.services.map(s => s.slug), ...publishedServiceSlugs])].map(slug => ({ slug }))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;
  const brief = serviceBriefs[slug];
  if (brief) return publishedServiceMetadata(brief, slug);const s=d.services.find(s=>s.slug===slug);return {title:s?.title,description:s?.description,openGraph:{images:s?[s.image]:[]},alternates:{canonical:'/services/'+slug}}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;
  const brief = serviceBriefs[slug];
  if (brief && !brief.existing) {
    return <><Header /><main id="main-content"><NewPublishedService service={brief} slug={slug} /></main><Footer /></>;
  }
const s=d.services.find(s=>s.slug===slug);if(!s)notFound();return <><Header/><ServiceDetail s={s} heroPhoto={brief} editorial={<><MappedServiceBrief slug={slug} />{slug==="appointment-coordination"&&<ScopeExample id={slug}/>}</>} /><Footer/></>}
import ScopeExample from "../ScopeExample";
