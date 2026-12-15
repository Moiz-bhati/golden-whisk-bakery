import {useState} from 'react';import {useSearchParams} from 'react-router-dom';
import {products,categories} from '../data/products';
import {Title,ProductCard} from '../components/shared';
import CategoryFilter from '../components/CategoryFilter';
export default function Menu(){const[params,setParams]=useSearchParams();const[q,setQ]=useState('');
const cat=params.get('category')||'All Products';
const list=products.filter(p=>(cat==='All Products'||p.category===cat)&&(p.name+p.desc).toLowerCase().includes(q.trim().toLowerCase()));
return <section><Title sub="Baked fresh.">Our Menu</Title>
<input className="search" type="search" aria-label="Search products" placeholder="Search cakes, cookies, bread" value={q} onChange={e=>setQ(e.target.value)}/>
<CategoryFilter items={['All Products',...categories]} active={cat} onChange={c=>setParams(c==='All Products'?{}:{category:c})}/>
{list.length?<div className="grid">{list.map(p=><ProductCard key={p.id} p={p}/>)}</div>:<p className="center">No matches. Try another word or category.</p>}</section>}