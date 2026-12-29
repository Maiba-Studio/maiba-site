import { getHomeEntries, getPublishedProjects } from "@/lib/data";
import Cabinet from "./Cabinet";

export const dynamic = "force-dynamic";
export const metadata = { title: "Cabinet of Curiosities" };

export default async function Page(){
  const [notes,projects] = await Promise.all([getHomeEntries(),getPublishedProjects()]);
  return <Cabinet items={[
    ...notes.map(n=>({title:n.title,href:"/field-notes/"+(n.slug||n.id),tags:[n.tag,...n.seoTags]})),
    ...projects.map(p=>({title:p.title,href:"/projects/"+p.slug,tags:["work"]}))
  ]}/>;
}
