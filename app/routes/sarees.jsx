import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import { products, formatPrice } from "../data/products";

export function meta() { return [{ title: "Sarees | Sreeja's Bridal Boutique" }, { name: "description", content: "Discover bridal silks, Kanchipuram, Banarasi and timeless sarees for every celebration." }]; }
export default function Sarees() {
 const [collection,setCollection]=useState("All"), [sort,setSort]=useState("featured");
 const collections=["All","Bridal silk","Banarasi","Traditional silk","Soft silk"];
 const items=useMemo(()=>{const list=products.filter(p=>p.category==="Sarees"&&(collection==="All"||p.collection===collection));if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);return list;},[collection,sort]);
 return <main className="bg-white text-[#30252A]"><div className="px-4 pt-5 sm:px-6 lg:px-10"><nav className="pb-5 text-[11px] text-[#938984]"><Link to="/">Home</Link><span className="mx-2">/</span><span className="text-[#681C32]">Sarees</span></nav></div>
 <section className="relative mx-4 overflow-hidden border-y border-[#E6D8CC] bg-[#F7F1EB] md:mx-6 lg:mx-10">
  <div className="absolute inset-y-0 left-0 w-1.5 bg-[#681C32]" />
  <div className="relative flex min-h-[190px] items-center justify-between gap-6 px-7 py-9 sm:px-12 md:min-h-[220px] md:px-16">
    <div className="max-w-2xl">
      <p className="text-[9px] font-semibold uppercase tracking-[.32em] text-[#986B62]">Woven stories · Heirloom elegance</p>
      <h1 className="mt-3 font-brand text-5xl leading-none text-[#481628] sm:text-6xl md:text-7xl">Sarees</h1>
      <p className="mt-3 max-w-xl text-xs leading-5 text-[#75635F] sm:text-sm">Discover timeless silks, graceful Banarasi weaves and occasion drapes chosen for celebrations worth remembering.</p>
    </div>
    <div className="hidden shrink-0 items-center gap-4 border-l border-[#D8C6B8] pl-8 text-right sm:flex">
      <span className="font-brand text-5xl italic text-[#B99578]">01</span>
      <span className="max-w-[100px] text-[9px] uppercase leading-5 tracking-[.22em] text-[#8D6A63]">The saree edit<br/>Sreeja's signature</span>
    </div>
  </div>
</section>
 <section className="px-4 py-10 sm:px-6 lg:px-10"><div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[.2em] text-[#9A737D]">Curated for you</p><h2 className="mt-1 font-brand text-3xl">The saree collection</h2><p className="mt-1 text-xs text-[#8D8580]">{items.length} pieces</p></div><label className="flex items-center gap-2 text-xs text-[#756D69]">Sort by <select value={sort} onChange={e=>setSort(e.target.value)} className="border border-[#E5DDD7] bg-white px-3 py-2"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
 <div className="mb-7 flex flex-wrap gap-2">{collections.map(item=><button key={item} onClick={()=>setCollection(item)} className={`border px-4 py-2 text-[10px] uppercase tracking-wider transition-colors ${collection===item?"border-[#681C32] bg-[#681C32] text-white":"border-[#E5DDD7] text-[#756D69] hover:border-[#681C32]"}`}>{item}</button>)}</div>
 <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">{items.map(p=><Link key={p.id} to={`/products/${p.id}`} className="group"><div className="relative aspect-[3/4] overflow-hidden bg-[#F0EAE4]"><img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"/><span className="absolute left-2 top-2 bg-white/90 px-2 py-1 text-[9px] text-[#8A4658]">{p.badge}</span></div><h3 className="mt-3 font-brand text-lg leading-snug">{p.name}</h3><div className="mt-1 flex flex-wrap gap-2 text-xs"><span className="font-semibold">{formatPrice(p.price)}</span><span className="text-[#A49B95] line-through">{formatPrice(p.originalPrice)}</span></div><span className="mt-2 inline-block text-[9px] uppercase tracking-[.16em] text-[#8A4658]">View details ↗</span></Link>)}</div></section></main>;
}
