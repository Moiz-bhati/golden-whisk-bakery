import {useState,useEffect} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {Menu,X,ShoppingBag,MessageCircle} from 'lucide-react';
import {site,wa} from '../data/site';import {useCart} from '../context/CartContext';
const links=[['/','Home'],['/menu','Our Menu'],['/custom-cakes','Custom Cakes'],['/about','About Us'],['/contact','Contact']];
const titles={'/cart':'Your Cart'};
export default function Layout({children}){
const[open,setOpen]=useState(false);const{count}=useCart();const{pathname}=useLocation();
useEffect(()=>{setOpen(false);window.scrollTo(0,0);const t=links.find(l=>l[0]===pathname)?.[1]||titles[pathname]||'Page not found';document.title=`${t} | ${site.name}`;
document.querySelector('meta[name=description]').content=`${t} at ${site.name}, artisan bakery and patisserie (demo website).`},[pathname]);
return <><nav><Link to="/" className="logo"><img src="/favicon.svg" alt=""/>{site.name}</Link>
<div className={open?'links open':'links'}>{links.map(([to,n])=><NavLink key={to} to={to} end>{n}</NavLink>)}<Link className="btn" to="/menu">Order Now</Link></div>
<Link to="/cart" className="icon" aria-label={`Cart, ${count} items`}><ShoppingBag/>{count>0&&<i>{count}</i>}</Link>
<button className="icon burger" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></nav>
<main>{children}</main>
<footer className="site"><div className="cols"><div><h3>{site.name}</h3><p>{site.tagline}</p></div>
<div>{links.map(([to,n])=><Link key={to} to={to}>{n}</Link>)}</div>
<div><p>{"+923341608186"}</p><p>{"moiz5051@gmail.com"}</p><p>{"Islamabad"}</p></div>
        <div>{site.hours.map(h => <p key={h}>{h}</p>)}{Object.entries(site.social).map(([n, u]) => <a key={n} href={"https://www.instagram.com/wearedevora"} target="_blank" rel="noreferrer">{n} </a>)}</div></div>
        <p className="credit">Demo website for a  bakery. <a href={"https://devora-technologis.vercel.app/contact"} target="_blank" rel="noreferrer">Website crafted by Devora Technologies</a></p></footer>
<button className="float" aria-label="Chat on WhatsApp" onClick={()=>wa('Hello! I have a general inquiry.')}><MessageCircle/></button></>}