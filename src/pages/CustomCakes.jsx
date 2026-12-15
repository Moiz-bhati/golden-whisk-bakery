import {useState,useEffect} from 'react';
import {photos,img} from '../data/products';import {wa} from '../data/site';
import {Img,Title,Field,message,today} from '../components/shared';
const sizes=['1 lb (serves 4-6)','2 lb (serves 8-12)','4 lb (serves 18-24)','Tiered (30+)'],flavours=['Vanilla','Chocolate','Strawberry','Red Velvet','Coffee','Lotus'],fillings=['Fresh Cream','Chocolate Ganache','Strawberry Compote','Caramel','Cream Cheese'];
export default function CustomCakes(){const[pic,setPic]=useState('');useEffect(()=>()=>{pic&&URL.revokeObjectURL(pic)},[pic]);
return <><section className="split"><Img eager src={img(photos.party,1000)} alt="Decorated celebration cake"/><div><h1>Custom Cakes</h1><p>Tell us the occasion, theme and date. We suggest a design and quote on WhatsApp. Please ask at least three days ahead.</p>
<p><b>Flavours:</b> {flavours.join(', ')}</p><p><b>Sizes:</b> {sizes.join(', ')}</p><p><b>Fillings:</b> {fillings.join(', ')}</p></div></section>
<section><Title>Design inspiration</Title><div className="gallery">{['cake','choc','cup','macaron','cup2','party'].map(k=><Img key={k} src={img(photos[k],400)} alt="Cake and dessert design idea"/>)}</div></section>
<section><Title sub="Sends your details to WhatsApp. Nothing is confirmed until the bakery replies.">Request your cake</Title>
<form className="form" onSubmit={e=>{e.preventDefault();wa(message('Custom cake inquiry',e.target)+(pic?'\nReference image: I will attach it in this chat':''))}}>
<Field label="Customer name" name="Name"/><Field label="Phone number" name="Phone" type="tel"/><Field label="Email" name="Email" type="email"/>
<Field label="Cake size" name="Size" options={sizes}/><Field label="Flavour" name="Flavour" options={flavours}/><Field label="Filling" name="Filling" options={fillings}/>
<Field label="Cake theme" name="Theme"/><Field label="Message on cake" name="Cake message" required={false} maxLength="50"/><Field label="Delivery date" name="Delivery date" type="date" min={today()}/>
<Field label="Additional instructions" name="Instructions" area required={false}/>
<label className="wide">Reference image (preview only)<input type="file" accept="image/*" onChange={e=>{const f=e.target.files[0];setPic(f?URL.createObjectURL(f):'')}}/></label>
{pic&&<div className="wide"><img className="preview" src={pic} alt="Your reference preview"/><p>WhatsApp links cannot carry files. Attach this image in the chat.</p></div>}
<button className="btn wide">Send inquiry on WhatsApp</button></form></section></>}