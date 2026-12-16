import { MappedServiceBrief } from "../published-service-catalog";
import { briefContent } from "../brief-content";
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
    const mapped = briefContent(slug, brief);
    const service = {
      slug,
      title: mapped.title,
      description: brief.deliverable,
      intro: brief.description,
      audience: brief.intro,
      scope: mapped.scope,
      inputs: [brief.start],
      outputs: [brief.deliverable],
      controls: ["Review a sample against the documented service limits before adding volume."],
      workflow: mapped.workflow,
      boundaries: [brief.owner],
      scenarios: mapped.scenarios,
      faqs: mapped.faqs,
      related: [],
      image: brief.photo,
      alt: brief.alt,
      position: "center",
    };
    return <><Header /><ServiceDetail s={service} published editorial={<ScopeExample id={brief.title} />} /><Footer /></>;
  }
const s=d.services.find(s=>s.slug===slug);if(!s)notFound();return <><Header/><ServiceDetail s={s} heroPhoto={brief} editorial={<><MappedServiceBrief slug={slug} />{slug==="appointment-coordination"&&<ScopeExample id={slug}/>}</>} /><Footer/></>}
import ScopeExample from "../ScopeExample";
