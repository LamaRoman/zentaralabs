export function JsonLd({data}:{data:Record<string,unknown>}){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,"\\u003c")}}/>}
const base="https://zentaralabs.com";
export function ProductData({name,slug,category,description,available}:{name:string;slug:string;category:string;description:string;available:boolean}){
 const url=base+"/products/"+slug;
 return <JsonLd data={{"@context":"https://schema.org","@graph":[{"@type":"WebApplication","@id":url+"#product",name,url,applicationCategory:category,operatingSystem:"Web browser",description,provider:{"@id":base+"/#organization"},...(available?{}:{creativeWorkStatus:"Preparing for launch"})},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem",position:1,name:"Home",item:base},{"@type":"ListItem",position:2,name,item:url}]}]}}/>
}
