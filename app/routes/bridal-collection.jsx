import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import { products, formatPrice } from "../data/products";

const categories = ["Bridal silk", "Banarasi", "Traditional silk", "Soft silk"];
const fabrics = ["Pure Kanchipuram silk", "Silk blend", "Pure silk", "Kanchipuram silk", "Silk cotton", "Soft silk"];
const colours = [
  { name: "Crimson", value: "#8F263D" }, { name: "Maroon", value: "#65243A" },
  { name: "Red", value: "#B52B38" }, { name: "Vermilion", value: "#D34B2F" },
  { name: "Blue", value: "#263F70" }, { name: "Mustard", value: "#B58A2C" }
];
const CheckList = ({ title, options, selected, onToggle }) => (
  <div className="border-b border-[#EEE8E3] py-4">
    <h3 className="mb-3 text-xs font-semibold text-[#30252A]">{title}</h3>
    <div className="space-y-2.5">
      {options.map(option => <label key={option} className="flex cursor-pointer items-center gap-2.5 text-xs text-[#756D69]">
        <input type="checkbox" checked={selected.includes(option)} onChange={() => onToggle(option)} className="h-3.5 w-3.5 accent-[#681C32]" />{option}
      </label>)}
    </div>
  </div>
);

export function meta() {
  return [
    { title: "Bridal Collection | Sreeja's Bridal Boutique" },
    { name: "description", content: "Explore bridal silk sarees, heirloom weaves and occasion-ready drapes at Sreeja's Bridal Boutique." }
  ];
}

export default function BridalCollection() {
  const [selected, setSelected] = useState({ category: [], colour: [], fabric: [] });
  const [maxPrice, setMaxPrice] = useState(80000);
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const toggle = (group, value) => setSelected(current => ({
    ...current,
    [group]: current[group].includes(value) ? current[group].filter(item => item !== value) : [...current[group], value]
  }));
  const clearAll = () => { setSelected({ category: [], colour: [], fabric: [] }); setMaxPrice(80000); };
  const bridalProducts = useMemo(() => {
    const list = products.filter(product =>
      product.category === "Sarees" &&
      product.price <= maxPrice &&
      (!selected.category.length || selected.category.includes(product.collection)) &&
      (!selected.colour.length || selected.colour.includes(product.colour)) &&
      (!selected.fabric.length || selected.fabric.includes(product.fabric))
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [selected, maxPrice, sort]);

  return <main className="bg-white text-[#30252A]">
    <div className="w-full px-4 pt-5 sm:px-6 lg:px-10">
      <nav aria-label="Breadcrumb" className="pb-5 text-[11px] text-[#938984]">
        <Link to="/" className="hover:text-[#681C32]">Home</Link><span className="mx-2">/</span><span className="text-[#681C32]">Bridal Collection</span>
      </nav>
    </div>

    <section className="relative mx-4 overflow-hidden border-y border-[#E6D8CC] bg-[#F7F1EB] md:mx-6 lg:mx-10">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-[#681C32]" />
      <div className="relative flex min-h-[190px] items-center justify-between gap-6 px-7 py-9 sm:px-12 md:min-h-[220px] md:px-16">
        <div className="max-w-2xl">
          <p className="text-[9px] font-semibold uppercase tracking-[.32em] text-[#986B62]">For the moments that become memories</p>
          <h1 className="mt-3 font-brand text-5xl leading-none text-[#481628] sm:text-6xl md:text-7xl">The Bridal Edit</h1>
          <p className="mt-3 max-w-xl text-xs leading-5 text-[#75635F] sm:text-sm">Heirloom Kanchipuram silks, rich Banarasi weaves and treasured drapes for your most meaningful celebrations.</p>
        </div>
        <div className="hidden shrink-0 items-center gap-4 border-l border-[#D8C6B8] pl-8 text-right sm:flex">
          <span className="font-brand text-5xl italic text-[#B99578]">03</span>
          <span className="max-w-[100px] text-[9px] uppercase leading-5 tracking-[.22em] text-[#8D6A63]">The bridal edit<br/>Sreeja's signature</span>
        </div>
      </div>
    </section>

    <section className="w-full px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-10">
      <div className="mb-5 flex items-center justify-between border-b border-[#EEE8E3] pb-4 lg:hidden">
        <span className="font-brand text-2xl">Filters</span>
        <button type="button" onClick={() => setFiltersOpen(open => !open)} className="border border-[#D9CFCA] px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#681C32]">{filtersOpen ? "Hide filters" : "Show filters"}</button>
      </div>
      <div className="grid gap-7 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-9">
        <aside className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
          <div className="mb-4 hidden items-center justify-between lg:flex">
            <h2 className="font-brand text-2xl">Filters</h2>
            <button type="button" onClick={clearAll} className="text-[10px] text-[#8A4658] hover:text-[#681C32]">Clear all</button>
          </div>
          <div className="border-b border-[#EEE8E3] py-4">
            <div className="mb-3 flex items-center justify-between text-[10px] text-[#8D8580]"><span>Price up to</span><span>{formatPrice(maxPrice)}</span></div>
            <input aria-label="Maximum price" type="range" min="5000" max="80000" step="1000" value={maxPrice} onChange={event => setMaxPrice(Number(event.target.value))} className="w-full accent-[#681C32]" />
            <div className="mt-1 flex justify-between text-[9px] text-[#A49B95]"><span>₹5,000</span><span>₹80,000</span></div>
          </div>
          <CheckList title="Category" options={categories} selected={selected.category} onToggle={value => toggle("category", value)} />
          <div className="border-b border-[#EEE8E3] py-4">
            <h3 className="mb-3 text-xs font-semibold text-[#30252A]">Colour</h3>
            <div className="space-y-2.5">
              {colours.map(colour => <label key={colour.name} className="flex cursor-pointer items-center gap-2.5 text-xs text-[#756D69]">
                <input type="checkbox" checked={selected.colour.includes(colour.name)} onChange={() => toggle("colour", colour.name)} className="h-3.5 w-3.5 accent-[#681C32]" />
                <span className="h-3 w-3 rounded-full border border-black/10" style={{ backgroundColor: colour.value }} />{colour.name}
              </label>)}
            </div>
          </div>
          <CheckList title="Fabric / material" options={fabrics} selected={selected.fabric} onToggle={value => toggle("fabric", value)} />
          <button type="button" onClick={clearAll} className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-[#8A4658] lg:hidden">Clear all filters</button>
        </aside>

        <div className="min-w-0">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#EEE8E3] pb-4">
            <div><p className="text-[10px] uppercase tracking-[.2em] text-[#9A737D]">Chosen for your special day</p><h2 className="mt-1 font-brand text-3xl">Bridal sarees</h2><p className="mt-1 text-[11px] text-[#8D8580]">{bridalProducts.length} pieces</p></div>
            <label className="flex items-center gap-2 text-[10px] text-[#756D69]">Sort by
              <select value={sort} onChange={event => setSort(event.target.value)} className="min-w-[125px] border border-[#E5DDD7] bg-white px-3 py-2.5 text-[11px] text-[#42353A] outline-none focus:border-[#681C32]">
                <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name</option>
              </select>
            </label>
          </div>
          {bridalProducts.length ? <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-3 lg:gap-x-6 lg:gap-y-9">
            {bridalProducts.map(product => <Link key={product.id} to={`/products/${product.id}`} className="group min-w-0">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#F0EAE4]">
                <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                <span className="absolute left-2.5 top-2.5 bg-[#FCFAF7]/95 px-2 py-1.5 text-[9px] text-[#8A4658]">{product.badge}</span>
              </div>
              <h3 className="mt-2.5 font-brand text-base leading-snug text-[#33272C] transition-colors group-hover:text-[#681C32] sm:text-lg">{product.name}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-2 text-[10px]"><span className="font-semibold text-[#30252A]">{formatPrice(product.price)}</span><span className="text-[#A49B95] line-through">{formatPrice(product.originalPrice)}</span><span className="text-[#9B737D]">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span></div>
              <span className="mt-2 inline-block text-[9px] uppercase tracking-[.16em] text-[#8A4658]">View details ↗</span>
            </Link>)}
          </div> : <div className="border border-dashed border-[#E5DDD7] px-5 py-16 text-center"><h3 className="font-brand text-3xl text-[#4A1426]">No pieces found</h3><p className="mt-2 text-sm text-[#8D8580]">Try changing your filters to see more of the collection.</p><button type="button" onClick={clearAll} className="mt-5 bg-[#681C32] px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-white">Clear all filters</button></div>}
        </div>
      </div>
    </section>
  </main>;
}
