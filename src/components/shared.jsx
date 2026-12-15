import {useState} from 'react';
import {useCart} from '../context/CartContext';
export const rs=n=>'Rs. '+n.toLocaleString('en-PK');
export const today=()=>new Date().toLocaleDateString('en-CA');
export const Img=({src,alt,className='',eager})=><img className={className} src={src} alt={alt} loading={eager?'eager':'lazy'} onError={e=>{e.target.onerror=null;e.target.src='/favicon.svg'}}/>;
export const Title=({children,sub})=><header className="title"><h2>{children}</h2>{sub&&<p>{sub}</p>}</header>;
export function ProductCard({p}){const{add}=useCart();const[done,setDone]=useState(false);
return <article className="card"><Img src={p.image} alt={p.name}/><div><small>{p.category}</small><h3>{p.name}</h3><p>{p.desc}</p>
<footer><b>{rs(p.price)}</b><button className="btn" onClick={()=>{add(p.id);setDone(true);setTimeout(()=>setDone(false),1200)}}>{done?'Added':'Add to Cart'}</button></footer></div></article>}
export function Field({label,name,type='text',options,area,required=true,...rest}){
return <label className={area?'wide':''}>{label}{required?' *':''}{options?<select name={name} required={required} {...rest}>{options.map(o=><option key={o}>{o}</option>)}</select>:area?<textarea name={name} rows="3" required={required} {...rest}/>:<input name={name} type={type} required={required} {...(type==='tel'?{pattern:'[0-9+ \\-]{10,16}',title:'10 to 16 digits'}:{pattern:type==='text'?'.*\\S.*':undefined})} {...rest}/>}</label>}
export const message=(title,form)=>title+'\n'+[...new FormData(form)].filter(([,v])=>typeof v==='string'&&v).map(([k,v])=>`${k}: ${v}`).join('\n');
