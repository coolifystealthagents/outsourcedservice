import {notFound} from 'next/navigation';
import {isPrunedPath} from '../../pruned-paths';
import { StickyArticleToc } from '../../sticky-article-toc';
import {Header,Footer,JsonLd} from '../../components';
import {researchPosts} from '../../fleet-content';
import {november08ResearchBatch} from '../../nov08-research';
import {november09ResearchBatch} from '../../nov09-research';
import {november10ResearchBatch} from '../../nov10-research';
import {november16ResearchBatch} from '../../nov16-research';
import {november18ResearchBatch} from '../../nov18-research';
import {november20ResearchBatch} from '../../nov20-research';
import {november21ResearchBatch} from '../../nov21-research';
import {november22ResearchBatch} from '../../nov22-research';
import {november23ResearchBatch} from '../../nov23-research';
import {november19ResearchBatch} from '../../nov19-research';
import {november17ResearchBatch} from '../../nov17-research';
import {november11ResearchBatch} from '../../nov11-research';
import {Nov08ResearchArticle} from '../../nov08-article';

const publicationDateFormatter=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
const formatPublicationDate=(value:string)=>publicationDateFormatter.format(new Date(`${value}T00:00:00Z`));

export function generateStaticParams(){return researchPosts.filter(p=>!isPrunedPath(`/research/${p.slug}`)).map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const post=researchPosts.find(p=>p.slug===slug);
  const updated=post&&'updated' in post&&typeof post.updated==='string'?post.updated:undefined;
  return post?{title:post.title,description:post.excerpt,alternates:{canonical:`https://outsourcedservice.com/research/${post.slug}`},openGraph:{title:post.title,description:post.excerpt,type:'article',url:`https://outsourcedservice.com/research/${post.slug}`,images:[`https://outsourcedservice.com${post.thumbnail}`],...(updated?{modifiedTime:updated}:{})}}:{}
}
export default async function ResearchArticle({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; if(isPrunedPath(`/research/${slug}`))notFound(); const post=researchPosts.find(p=>p.slug===slug); if(!post)notFound(); const updated='updated' in post&&typeof post.updated==='string'?post.updated:post.published;
  const url=`https://outsourcedservice.com/research/${post.slug}`;
  const nov08=november08ResearchBatch.find(p=>p.slug===slug);
  const nov09=november09ResearchBatch.find(p=>p.slug===slug);
  const nov10=november10ResearchBatch.find(p=>p.slug===slug);
  const nov16=november16ResearchBatch.find(p=>p.slug===slug);
  const nov18=november18ResearchBatch.find(p=>p.slug===slug);
  const nov20=november20ResearchBatch.find(p=>p.slug===slug);
  const nov21=november21ResearchBatch.find(p=>p.slug===slug);
  const nov22=november22ResearchBatch.find(p=>p.slug===slug);
  const nov23=november23ResearchBatch.find(p=>p.slug===slug);
  const nov19=november19ResearchBatch.find(p=>p.slug===slug);
  const nov17=november17ResearchBatch.find(p=>p.slug===slug);
  const nov11=november11ResearchBatch.find(p=>p.slug===slug);
  const novPost=nov23||nov22||nov21||nov20||nov19||nov18||nov17||nov16||nov11||nov10||nov09||nov08;
  if(novPost) return <><Header/><main className="section content-page"><JsonLd data={{'@context':'https://schema.org','@type':'Article','@id':`${url}#article`,headline:novPost.title,description:novPost.excerpt,datePublished:novPost.published,dateModified:novPost.published,mainEntityOfPage:url,image:`https://outsourcedservice.com${novPost.image}`,author:{'@type':'Organization',name:'Outsourced Service',url:'https://outsourcedservice.com'},publisher:{'@type':'Organization',name:'Outsourced Service',url:'https://outsourcedservice.com'},citation:novPost.sources.map(source=>source.url)}}/><Nov08ResearchArticle post={novPost!}/></main><Footer/></>;
  return <><Header/><main className="fleet-main"><JsonLd data={{'@context':'https://schema.org','@type':'Article','@id':`${url}#article`,headline:post.title,description:post.excerpt,datePublished:post.published,dateModified:updated,mainEntityOfPage:url,image:`https://outsourcedservice.com${post.thumbnail}`,author:{'@type':'Organization',name:'Outsourced Service',url:'https://outsourcedservice.com'},publisher:{'@type':'Organization',name:'Outsourced Service',url:'https://outsourcedservice.com'},citation:post.sources.map(source=>source.url)}}/><article className="section article-shell"><p className="eyebrow">Philippines staffing research · Published: <time dateTime={post.published}>{formatPublicationDate(post.published)}</time></p><h1>{post.title}</h1><nav className="hat-toc-desktop sticky" aria-label="On this page"><strong>On this page</strong><a href="#plan-support">Plan this support lane</a><a href="#research-key-stats">Key stats and source notes</a><a href="#research-faq">FAQs</a><a href="#research-related">Related research</a></nav><p className="lead">{post.excerpt}</p><img src={post.thumbnail} alt={post.title}/><aside className="card" aria-label="Research summary"><p><strong>Headline metric:</strong> {post.headlineStat}</p></aside>{post.body.map((x,i)=><p key={i}>{x}</p>)}{post.serviceHandoff&&<section aria-label="Plan this support lane"><h2 id="plan-support">Plan this support lane</h2><p>{post.serviceHandoff.lead} <a href={`/services/${post.serviceHandoff.slug}`}>{post.serviceHandoff.label}</a>.</p></section>}<h2 id="research-key-stats">Key stats and source notes</h2><p>{post.methodology}</p><ol>{post.sources.map((source,i)=><li key={source.url}><a href={source.url} rel="noreferrer">{i+1}. {source.label}</a></li>)}</ol><h2 id="research-faq">FAQs</h2>{post.faq.map(item=><section key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></section>)}<h2 id="research-related">Related Research</h2><div className="fleet-card-grid">{post.related.map(related=>{const item=researchPosts.find(candidate=>candidate.slug===related);return item?<a className="fleet-card" href={`/research/${item.slug}`} key={item.slug}><h3>{item.title}</h3><p>{item.excerpt}</p></a>:null})}</div></article></main><Footer/></>
}
