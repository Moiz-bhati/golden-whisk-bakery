import {useState} from 'react';import {Link} from 'react-router-dom';
import {useCart} from '../context/CartContext';import {wa} from '../data/site';
import {Img,Title,Field,rs,message,today} from '../components/shared';
export default function Cart(){const{items,set,total,clear}=useCart();const[mode,setMode]=useState('Delivery');const[sent,setSent]=useState(false);
if(!items.length)return <section className="center"><h1>Your cart is empty</h1><p>Add something fresh from the menu.</p><Link className="btn" to="/menu">Browse the menu</Link></section>;
return <section><Title>Your cart</Title>{items.map(i=><div className="row" key={i.id}><Img src={i.image} alt={i.name}/><div><h3>{i.name}</h3><p>{rs(i.price)} each</p></div>
<div className="qty"><button aria-label="Decrease" onClick={()=>set(i.id,i.qty-1)}>−</button><span>{i.qty}</span><button aria-label="Increase" onClick={()=>set(i.id,i.qty+1)}>+</button></div><b>{rs(i.price*i.qty)}</b><button className="link" onClick={()=>set(i.id,0)}>Remove</button></div>)}
<div className="totals"><p>Subtotal: {rs(total)}</p><h3>Total: {rs(total)}</h3><p>Delivery charges, if any, are confirmed by the bakery.</p><button className="link" onClick={clear}>Empty cart</button></div>
<Title sub="Demo checkout. No payment is taken and no order is confirmed.">Checkout</Title>
<form className="form" onSubmit={e=>{e.preventDefault();wa(message('Product order request',e.target)+'\n\nItems:\n'+items.map(i=>`${i.qty} x ${i.name} = ${rs(i.price*i.qty)}`).join('\n')+`\nTotal: ${rs(total)}`);setSent(true)}}>
<Field label="Name" name="Name"/><Field label="Phone" name="Phone" type="tel"/><Field label="Delivery or pickup" name="Method" options={['Delivery','Pickup']} value={mode} onChange={e=>setMode(e.target.value)}/>
<Field label="Preferred date" name="Date" type="date" min={today()}/>{mode==='Delivery'&&<Field label="Delivery address" name="Address" area/>}<Field label="Additional instructions" name="Instructions" area required={false}/>
<button className="btn wide">Send order on WhatsApp</button>{sent&&<p className="wide ok" role="status">Press send in WhatsApp to share your request. It is not confirmed until the bakery replies.</p>}</form></section>}