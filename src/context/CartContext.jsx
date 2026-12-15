import {createContext,useContext,useEffect,useState} from 'react';
import {products} from '../data/products';
const C=createContext();export const useCart=()=>useContext(C);
export function CartProvider({children}){
const[q,setQ]=useState(()=>{try{return JSON.parse(localStorage.getItem('gw-cart'))||{}}catch{return{}}});
useEffect(()=>{try{localStorage.setItem('gw-cart',JSON.stringify(q))}catch{}},[q]);
const set=(id,n)=>setQ(o=>{const c={...o};n>0?c[id]=n:delete c[id];return c});
const items=products.filter(p=>q[p.id]).map(p=>({...p,qty:q[p.id]}));
return <C.Provider value={{items,set,add:id=>setQ(o=>({...o,[id]:(o[id]||0)+1})),clear:()=>setQ({}),
count:items.reduce((s,i)=>s+i.qty,0),total:items.reduce((s,i)=>s+i.qty*i.price,0)}}>{children}</C.Provider>}
