import {useState} from 'react';import {site,wa} from '../data/site';import {Title,Field} from '../components/shared';
export default function Contact(){const[ok,setOk]=useState(false);
return <section><Title sub="Questions, bulk orders or event planning.">Contact us</Title><div className="split flat">
<form className="form" onSubmit={e=>{e.preventDefault();setOk(true);e.target.reset()}}><Field label="Name" name="name"/><Field label="Phone" name="phone" type="tel" required={false}/><Field label="Email" name="email" type="email"/><Field label="Message" name="msg" area/><button className="btn wide">Check and submit</button>
{ok&&<p className="wide ok" role="status">Your details passed validation. This is a demo form, so no message or email was sent.</p>}</form>
<div><p>{site.phone}<br/>{site.email}<br/>{site.address}</p>{site.hours.map(h=><p key={h}>{h}</p>)}
<button className="btn gold" onClick={()=>wa('Hello! I have a general inquiry.')}>Chat on WhatsApp</button>
<p>{Object.entries(site.social).map(([n,u])=><a key={n} href={u} target="_blank" rel="noreferrer">{n} </a>)}</p>
{site.mapEmbed?<iframe title="Map" src={site.mapEmbed} loading="lazy"/>:<div className="map">Google Maps placeholder</div>}</div></div></section>}
